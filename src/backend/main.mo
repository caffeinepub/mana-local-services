import Map "mo:core/Map";
import Set "mo:core/Set";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  public type ServiceCategory = {
    id : Nat;
    name : Text;
    description : Text;
  };
  public type WorkerProfile = {
    id : Nat;
    owner : Principal;
    name : Text;
    phone : Text;
    serviceType : Text;
    area : Text;
    hourlyRate : Nat;
  };
  public type Booking = {
    id : Nat;
    workerId : Nat;
    customerId : Principal;
    date : Text;
    time : Text;
    duration : Nat;
    status : { #pending; #confirmed; #completed; #cancelled };
  };
  public type Review = {
    id : Nat;
    workerId : Nat;
    customerId : Principal;
    rating : Nat; // 1-5
    comment : Text;
  };
  public type CreateWorkerProfileRequest = {
    name : Text;
    phone : Text;
    serviceType : Text;
    area : Text;
    hourlyRate : Nat;
  };
  public type UpdateWorkerProfileRequest = {
    name : Text;
    phone : Text;
    serviceType : Text;
    area : Text;
    hourlyRate : Nat;
  };
  public type CreateBookingRequest = {
    workerId : Nat;
    date : Text;
    time : Text;
    duration : Nat;
  };
  public type CreateReviewRequest = {
    workerId : Nat;
    rating : Nat;
    comment : Text;
  };
  public type UserProfile = {
    name : Text;
  };

  module WorkerProfile {
    public func compare(a : WorkerProfile, b : WorkerProfile) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  let serviceCategories = Map.empty<Nat, ServiceCategory>();
  let workerProfiles = Map.empty<Nat, WorkerProfile>();
  let bookings = Map.empty<Nat, Booking>();
  let reviews = Map.empty<Nat, Review>();
  let customerBookings = Map.empty<Principal, Set.Set<Nat>>();
  let workerBookings = Map.empty<Nat, Set.Set<Nat>>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  var nextCategoryId = 0;
  var nextWorkerId = 0;
  var nextBookingId = 0;
  var nextReviewId = 0;

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Service Category Management (Admin only)
  public shared ({ caller }) func createServiceCategory(name : Text, description : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create service categories");
    };
    let category : ServiceCategory = {
      id = nextCategoryId;
      name;
      description;
    };
    serviceCategories.add(nextCategoryId, category);
    nextCategoryId += 1;
  };

  public query func getAllServiceCategories() : async [ServiceCategory] {
    serviceCategories.values().toArray();
  };

  // Worker Profile Management
  public shared ({ caller }) func createWorkerProfile(request : CreateWorkerProfileRequest) : async {
    id : Nat;
  } {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create worker profiles");
    };
    let profile : WorkerProfile = {
      id = nextWorkerId;
      owner = caller;
      name = request.name;
      phone = request.phone;
      serviceType = request.serviceType;
      area = request.area;
      hourlyRate = request.hourlyRate;
    };
    workerProfiles.add(nextWorkerId, profile);
    let id = nextWorkerId;
    nextWorkerId += 1;
    { id };
  };

  public shared ({ caller }) func updateWorkerProfile(id : Nat, request : UpdateWorkerProfileRequest) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update worker profiles");
    };
    switch (workerProfiles.get(id)) {
      case null {
        Runtime.trap("Worker profile not found");
      };
      case (?existingProfile) {
        if (existingProfile.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Only the profile owner can update this profile");
        };
        let updatedProfile : WorkerProfile = {
          id = existingProfile.id;
          owner = existingProfile.owner;
          name = request.name;
          phone = request.phone;
          serviceType = request.serviceType;
          area = request.area;
          hourlyRate = request.hourlyRate;
        };
        workerProfiles.add(id, updatedProfile);
      };
    };
  };

  public query func getWorkerProfile(id : Nat) : async ?WorkerProfile {
    workerProfiles.get(id);
  };

  public query func getAllWorkerProfiles() : async [WorkerProfile] {
    workerProfiles.values().toArray().sort();
  };

  // Booking Management
  public shared ({ caller }) func createBooking(request : CreateBookingRequest) : async { id : Nat } {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create bookings");
    };
    switch (workerProfiles.get(request.workerId)) {
      case null {
        Runtime.trap("Worker profile not found");
      };
      case (?_) {
        let booking : Booking = {
          id = nextBookingId;
          workerId = request.workerId;
          customerId = caller;
          date = request.date;
          time = request.time;
          duration = request.duration;
          status = #pending;
        };
        bookings.add(nextBookingId, booking);
        
        switch (customerBookings.get(caller)) {
          case null {
            let newSet = Set.empty<Nat>();
            newSet.add(nextBookingId);
            customerBookings.add(caller, newSet);
          };
          case (?existingSet) {
            existingSet.add(nextBookingId);
          };
        };

        switch (workerBookings.get(request.workerId)) {
          case null {
            let newSet = Set.empty<Nat>();
            newSet.add(nextBookingId);
            workerBookings.add(request.workerId, newSet);
          };
          case (?existingSet) {
            existingSet.add(nextBookingId);
          };
        };

        let id = nextBookingId;
        nextBookingId += 1;
        { id };
      };
    };
  };

  public query ({ caller }) func getBooking(id : Nat) : async ?Booking {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view bookings");
    };
    switch (bookings.get(id)) {
      case null { null };
      case (?booking) {
        let workerOwner = switch (workerProfiles.get(booking.workerId)) {
          case null { Principal.fromText("aaaaa-aa") };
          case (?profile) { profile.owner };
        };
        if (booking.customerId == caller or workerOwner == caller or AccessControl.isAdmin(accessControlState, caller)) {
          ?booking;
        } else {
          Runtime.trap("Unauthorized: Can only view your own bookings");
        };
      };
    };
  };

  public query ({ caller }) func getMyBookings() : async [Booking] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view bookings");
    };
    switch (customerBookings.get(caller)) {
      case null { [] };
      case (?bookingIds) {
        let result = List.empty<Booking>();
        for (id in bookingIds.values()) {
          switch (bookings.get(id)) {
            case (?booking) {
              result.add(booking);
            };
            case null {};
          };
        };
        result.toArray();
      };
    };
  };

  public query ({ caller }) func getWorkerBookings(workerId : Nat) : async [Booking] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view bookings");
    };
    switch (workerProfiles.get(workerId)) {
      case null {
        Runtime.trap("Worker profile not found");
      };
      case (?profile) {
        if (profile.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view bookings for your own worker profile");
        };
        switch (workerBookings.get(workerId)) {
          case null { [] };
          case (?bookingIds) {
            let result = List.empty<Booking>();
            for (id in bookingIds.values()) {
              switch (bookings.get(id)) {
                case (?booking) {
                  result.add(booking);
                };
                case null {};
              };
            };
            result.toArray();
          };
        };
      };
    };
  };

  public shared ({ caller }) func updateBookingStatus(id : Nat, status : { #pending; #confirmed; #completed; #cancelled }) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update bookings");
    };
    switch (bookings.get(id)) {
      case null {
        Runtime.trap("Booking not found");
      };
      case (?existingBooking) {
        let workerOwner = switch (workerProfiles.get(existingBooking.workerId)) {
          case null { Principal.fromText("aaaaa-aa") };
          case (?profile) { profile.owner };
        };
        if (existingBooking.customerId != caller and workerOwner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Only the customer or worker can update this booking");
        };
        let updatedBooking : Booking = {
          id = existingBooking.id;
          workerId = existingBooking.workerId;
          customerId = existingBooking.customerId;
          date = existingBooking.date;
          time = existingBooking.time;
          duration = existingBooking.duration;
          status = status;
        };
        bookings.add(id, updatedBooking);
      };
    };
  };

  // Review Management
  public shared ({ caller }) func createReview(request : CreateReviewRequest) : async { id : Nat } {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create reviews");
    };
    if (request.rating < 1 or request.rating > 5) {
      Runtime.trap("Rating must be between 1 and 5");
    };
    switch (workerProfiles.get(request.workerId)) {
      case null {
        Runtime.trap("Worker profile not found");
      };
      case (?_) {
        let review : Review = {
          id = nextReviewId;
          workerId = request.workerId;
          customerId = caller;
          rating = request.rating;
          comment = request.comment;
        };
        reviews.add(nextReviewId, review);
        let id = nextReviewId;
        nextReviewId += 1;
        { id };
      };
    };
  };

  public query func getWorkerReviews(workerId : Nat) : async [Review] {
    let result = List.empty<Review>();
    for (review in reviews.values()) {
      if (review.workerId == workerId) {
        result.add(review);
      };
    };
    result.toArray();
  };

  public query ({ caller }) func getReview(id : Nat) : async ?Review {
    reviews.get(id);
  };
};
