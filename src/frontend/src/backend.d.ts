import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ServiceCategory {
    id: bigint;
    name: string;
    description: string;
}
export interface CreateReviewRequest {
    workerId: bigint;
    comment: string;
    rating: bigint;
}
export interface CreateBookingRequest {
    workerId: bigint;
    duration: bigint;
    date: string;
    time: string;
}
export interface WorkerProfile {
    id: bigint;
    serviceType: string;
    owner: Principal;
    area: string;
    name: string;
    hourlyRate: bigint;
    phone: string;
}
export interface UpdateWorkerProfileRequest {
    serviceType: string;
    area: string;
    name: string;
    hourlyRate: bigint;
    phone: string;
}
export interface CreateWorkerProfileRequest {
    serviceType: string;
    area: string;
    name: string;
    hourlyRate: bigint;
    phone: string;
}
export interface Booking {
    id: bigint;
    status: Variant_cancelled_pending_completed_confirmed;
    workerId: bigint;
    duration: bigint;
    date: string;
    time: string;
    customerId: Principal;
}
export interface Review {
    id: bigint;
    workerId: bigint;
    comment: string;
    customerId: Principal;
    rating: bigint;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum Variant_cancelled_pending_completed_confirmed {
    cancelled = "cancelled",
    pending = "pending",
    completed = "completed",
    confirmed = "confirmed"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createBooking(request: CreateBookingRequest): Promise<{
        id: bigint;
    }>;
    createReview(request: CreateReviewRequest): Promise<{
        id: bigint;
    }>;
    createServiceCategory(name: string, description: string): Promise<void>;
    createWorkerProfile(request: CreateWorkerProfileRequest): Promise<{
        id: bigint;
    }>;
    getAllServiceCategories(): Promise<Array<ServiceCategory>>;
    getAllWorkerProfiles(): Promise<Array<WorkerProfile>>;
    getBooking(id: bigint): Promise<Booking | null>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getMyBookings(): Promise<Array<Booking>>;
    getReview(id: bigint): Promise<Review | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getWorkerBookings(workerId: bigint): Promise<Array<Booking>>;
    getWorkerProfile(id: bigint): Promise<WorkerProfile | null>;
    getWorkerReviews(workerId: bigint): Promise<Array<Review>>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateBookingStatus(id: bigint, status: Variant_cancelled_pending_completed_confirmed): Promise<void>;
    updateWorkerProfile(id: bigint, request: UpdateWorkerProfileRequest): Promise<void>;
}
