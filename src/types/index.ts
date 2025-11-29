export interface AuthUser {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  role?: string;
}

export interface Nutrient {
  id: string;
  name: string;
  unit: string;
  description: string;
  category: string;
  created_at: string;
}

export interface DailyRequirement {
  id: string;
  nutrient_id: string;
  age_group: string;
  min_value: number;
  max_value: number;
  created_at: string;
}

export interface UserMeal {
  id: string;
  user_id: string;
  meal_name: string;
  meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  consumed_at: string;
  notes?: string;
  created_at: string;
}

export interface MealNutrient {
  id: string;
  meal_id: string;
  nutrient_id: string;
  amount: number;
  created_at: string;
}

export interface DietaryRecommendation {
  id: string;
  title: string;
  description: string;
  target_age_group: string;
  nutrient_focus: string[];
  recommendation_type: 'deficiency' | 'prevention' | 'general';
  priority: 'low' | 'medium' | 'high';
  active: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserHealthData {
  id: string;
  user_id: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  height?: number;
  weight?: number;
  activity_level?: string;
  health_conditions?: string[];
  allergies?: string[];
  dietary_restrictions?: string[];
  created_at: string;
  updated_at: string;
}

export interface NutrientIntake {
  nutrient: Nutrient;
  current: number;
  required: number;
  percentage: number;
  status: 'deficient' | 'adequate' | 'optimal' | 'excess';
}
