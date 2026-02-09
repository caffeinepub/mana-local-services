import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Wrench } from 'lucide-react';

const SERVICE_CATEGORIES = [
  {
    id: 'Electrician',
    name: 'Electrician',
    icon: '/assets/generated/category-electrician.dim_256x256.png',
  },
  {
    id: 'Plumber',
    name: 'Plumber',
    icon: '/assets/generated/category-plumber.dim_256x256.png',
  },
  {
    id: 'AC Repair',
    name: 'AC Repair',
    icon: '/assets/generated/category-ac-repair.dim_256x256.png',
  },
  {
    id: 'Carpenter',
    name: 'Carpenter',
    icon: '/assets/generated/category-carpenter.dim_256x256.png',
  },
  {
    id: 'Painter',
    name: 'Painter',
    icon: '/assets/generated/category-painter.dim_256x256.png',
  },
];

export default function HomePage() {
  const navigate = useNavigate();

  const handleCategoryClick = (serviceType: string) => {
    navigate({ to: '/workers/$serviceType', params: { serviceType } });
  };

  const handleMyProfile = () => {
    navigate({ to: '/my-profile' });
  };

  return (
    <div className="container max-w-4xl mx-auto px-4 py-8">
      <div className="space-y-8">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-bold text-foreground">Find Local Services</h2>
          <p className="text-lg text-muted-foreground">
            Select a service category to find trusted professionals near you
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {SERVICE_CATEGORIES.map((category) => (
            <Card
              key={category.id}
              className="cursor-pointer transition-all hover:shadow-lg hover:scale-105 active:scale-95"
              onClick={() => handleCategoryClick(category.id)}
            >
              <CardContent className="p-6 flex flex-col items-center gap-4">
                <img
                  src={category.icon}
                  alt={category.name}
                  className="h-20 w-20 object-contain"
                />
                <h3 className="text-lg font-semibold text-center text-foreground">
                  {category.name}
                </h3>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="pt-6 border-t">
          <Button
            onClick={handleMyProfile}
            variant="outline"
            size="lg"
            className="w-full h-14 text-base gap-2"
          >
            <Wrench className="h-5 w-5" />
            Manage My Worker Profile
          </Button>
        </div>
      </div>
    </div>
  );
}
