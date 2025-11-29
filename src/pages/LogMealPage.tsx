import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export default function LogMealPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [mealName, setMealName] = useState("");
  const [nutrients, setNutrients] = useState([]);
  const [selectedNutrients, setSelectedNutrients] = useState({});

  // Fetch nutrients to show dropdowns
  useEffect(() => {
    fetch("http://localhost:8082/api/nutrients")
      .then((res) => res.json())
      .then((data) => setNutrients(data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      userId: user.id,
      name: mealName,
      nutrients: selectedNutrients,
    };

    const res = await fetch("http://localhost:8082/meals/log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      toast.success("Meal logged!");
      navigate("/");
    } else {
      toast.error("Failed to save meal");
    }
  };

  return (
    <div className="min-h-screen p-6 flex justify-center items-center bg-gradient-to-br from-primary/10 via-background to-accent/10">
      <Card className="w-full max-w-2xl shadow-lg rounded-xl">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Log a Meal</CardTitle>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">

            <div className="space-y-2">
              <Label>Meal Name</Label>
              <Input
                placeholder="e.g. Breakfast, Snack, Oats, etc."
                value={mealName}
                onChange={(e) => setMealName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Nutrients</Label>

              {nutrients.map((n) => (
                <div key={n._id} className="flex items-center gap-2 my-2">
                  <Label className="w-32">{n.name}</Label>
                  <Input
                    type="number"
                    placeholder={`Amount in ${n.unit}`}
                    className="flex-1"
                    onChange={(e) =>
                      setSelectedNutrients({
                        ...selectedNutrients,
                        [n._id]: Number(e.target.value),
                      })
                    }
                  />
                </div>
              ))}
            </div>

            <Button type="submit" className="w-full text-lg py-3">
              Save Meal
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
