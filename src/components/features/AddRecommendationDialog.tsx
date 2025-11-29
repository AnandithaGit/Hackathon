import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

interface AddRecommendationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function AddRecommendationDialog({ open, onOpenChange }: AddRecommendationDialogProps) {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [ageGroup, setAgeGroup] = useState('6-18 years');
  const [nutrientFocus, setNutrientFocus] = useState('');
  const [type, setType] = useState<'deficiency' | 'prevention' | 'general'>('general');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');

  const addRecommendation = useMutation({
    mutationFn: async () => {
      const { error } = await supabase
        .from('dietary_recommendations')
        .insert({
          title,
          description,
          target_age_group: ageGroup,
          nutrient_focus: nutrientFocus.split(',').map(n => n.trim()),
          recommendation_type: type,
          priority,
          active: true,
        });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['all-recommendations'] });
      toast.success('Recommendation added successfully');
      onOpenChange(false);
      setTitle('');
      setDescription('');
      setNutrientFocus('');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to add recommendation');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addRecommendation.mutate();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Add New Recommendation</DialogTitle>
          <DialogDescription>
            Create a dietary recommendation for users
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Boost Iron Intake"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detailed recommendation..."
              rows={4}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="ageGroup">Target Age Group</Label>
              <Select value={ageGroup} onValueChange={setAgeGroup}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="6-12 years">6-12 years</SelectItem>
                  <SelectItem value="13-18 years">13-18 years</SelectItem>
                  <SelectItem value="6-18 years">6-18 years</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Select value={type} onValueChange={(v: any) => setType(v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="deficiency">Deficiency</SelectItem>
                  <SelectItem value="prevention">Prevention</SelectItem>
                  <SelectItem value="general">General</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nutrientFocus">Nutrient Focus (comma-separated)</Label>
              <Input
                id="nutrientFocus"
                value={nutrientFocus}
                onChange={(e) => setNutrientFocus(e.target.value)}
                placeholder="e.g., Iron, Vitamin C"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="priority">Priority</Label>
              <Select value={priority} onValueChange={(v: any) => setPriority(v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={addRecommendation.isPending}>
              {addRecommendation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Add Recommendation
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
