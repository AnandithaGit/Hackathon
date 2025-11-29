import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlusCircle, Apple, TrendingUp, BookOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";
import NutrientCard from "@/components/features/NutrientCard";

export default function UserDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [nutrients, setNutrients] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [todayMeals, setTodayMeals] = useState([]);

  // ⭐ Fetch nutrients + recommendations from your backend
  useEffect(() => {
    // Fetch nutrients
    fetch("http://localhost:8082/api/nutrients")
      .then((res) => res.json())
      .then((data) => setNutrients(data))
      .catch(() => console.log("No nutrient data yet"));

    // Fetch recommendations
    fetch("http://localhost:8082/api/nutrients/recommendations")
      .then((res) => res.json())
      .then((data) => setRecommendations(data))
      .catch(() => console.log("No recommendations yet"));

    // TEMP meals until backend meal system is connected
    setTodayMeals([
      { id: 1, name: "Breakfast" },
      { id: 2, name: "Lunch" },
    ]);
  }, []);

  // ⭐ Nutrient intake calculation (temp version before meal nutrients)
  const calculateNutrientIntakes = () => {
    return nutrients.map((n) => {
      const required = (n.defaultDailyMin + n.defaultDailyMax) / 2;

      // TEMP random intake to show UI bars
      const current = Math.floor(Math.random() * required);

      let status = "adequate";
      const percent = (current / required) * 100;

      if (percent < 50) status = "deficient";
      else if (percent >= 80 && percent <= 120) status = "optimal";
      else if (percent > 120) status = "excess";

      return {
        nutrient: n,
        current,
        required,
        status,
      };
    });
  };

  const nutrientIntakes = calculateNutrientIntakes();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-8">
        <div className="space-y-8">
          
          {/* Dashboard Title + Log Meal button */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Your Nutrition Dashboard</h1>
              <p className="text-muted-foreground mt-1">
                Track your daily nutrient intake and get personalized recommendations
              </p>
            </div>
            <Button onClick={() => navigate("/log-meal")} size="lg">
              <PlusCircle className="mr-2 h-5 w-5" />
              Log Meal
            </Button>
          </div>

          {/* Top Stats */}
          <div className="grid gap-6 md:grid-cols-3">
            {/* Meals Today */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Meals Today</CardTitle>
                <Apple className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{todayMeals.length}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  Keep logging your meals
                </p>
              </CardContent>
            </Card>

            {/* Nutrients Count */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Nutrients Tracked</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{nutrients.length}</div>
              </CardContent>
            </Card>

            {/* Deficiencies */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Deficiencies</CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-destructive">
                  {
                    nutrientIntakes.filter((n) => n.status === "deficient").length
                  }
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="nutrients" className="space-y-6">
            <TabsList>
              <TabsTrigger value="nutrients">Nutrient Status</TabsTrigger>
              <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
            </TabsList>

            {/* ⭐ Nutrient Cards */}
            <TabsContent value="nutrients" className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {nutrientIntakes.map((intake) => (
                  <NutrientCard key={intake.nutrient._id} intake={intake} />
                ))}
              </div>
            </TabsContent>

            {/* ⭐ Recommendations */}
            <TabsContent value="recommendations" className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                {recommendations.map((rec) => (
                  <Card key={rec._id} className="p-4">
                    <CardHeader>
                      <CardTitle>{rec.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-muted-foreground">
                      {rec.detail}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

          </Tabs>
        </div>
      </main>
    </div>
  );
}
