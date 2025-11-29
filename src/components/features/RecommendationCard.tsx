import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DietaryRecommendation } from '@/types';
import { AlertTriangle, Info, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RecommendationCardProps {
  recommendation: DietaryRecommendation;
}

export default function RecommendationCard({ recommendation }: RecommendationCardProps) {
  const getIcon = () => {
    switch (recommendation.recommendation_type) {
      case 'deficiency':
        return <AlertTriangle className="h-5 w-5 text-destructive" />;
      case 'prevention':
        return <Info className="h-5 w-5 text-warning" />;
      default:
        return <Lightbulb className="h-5 w-5 text-accent" />;
    }
  };

  const getPriorityBadge = () => {
    const variants = {
      high: 'destructive',
      medium: 'default',
      low: 'secondary',
    } as const;

    return (
      <Badge variant={variants[recommendation.priority]}>
        {recommendation.priority} priority
      </Badge>
    );
  };

  return (
    <Card className="nutrient-card">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
        <div className="flex items-start gap-3">
          {getIcon()}
          <div className="space-y-1">
            <CardTitle className="text-base font-semibold">
              {recommendation.title}
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              {recommendation.target_age_group}
            </p>
          </div>
        </div>
        {getPriorityBadge()}
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-relaxed mb-3">
          {recommendation.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {recommendation.nutrient_focus.map((nutrient) => (
            <Badge key={nutrient} variant="outline" className="text-xs">
              {nutrient}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
