'use client';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { useFilterStore } from '@/hooks/use-filter-store';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { MI_TO_KM } from '@/lib/utils';
import { useTranslation } from '@/lib/i18n/context';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';

export default function FilterSheet() {
  const { isOpen, onClose, distance, setDistance, ageRange, setAgeRange, unit, setUnit, gender, setGender, orientation, setOrientation, relationshipGoals, setRelationshipGoals } = useFilterStore();
  const { t } = useTranslation();

  const handleAgeChange = (newRange: number[]) => {
    const updatedRange = [Math.max(18, newRange[0]), newRange[1]];
    setAgeRange(updatedRange as [number, number]);
  };

   const relationshipGoalOptions = [
    { id: 'long-term', label: t.filters.relationship.options.longTerm },
    { id: 'short-term', label: t.filters.relationship.options.shortTerm },
    { id: 'friendship', label: t.filters.relationship.options.friendship },
    { id: 'casual', label: t.filters.relationship.options.casual },
  ];

  const handleRelationshipGoalChange = (goalId: string, checked: boolean) => {
    const newGoals = checked
      ? [...relationshipGoals, goalId]
      : relationshipGoals.filter((g) => g !== goalId);
    setRelationshipGoals(newGoals);
  };

  const maxDistance = unit === 'km' ? 100 : Math.round(100 / MI_TO_KM);
  const currentDistance = Math.min(distance, maxDistance);

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle>{t.filters.title}</SheetTitle>
          <SheetDescription>
            {t.filters.description}
          </SheetDescription>
        </SheetHeader>
        <div className="py-8 space-y-8">
          <div className="space-y-4">
             <Label className="text-lg font-semibold">{t.filters.distanceUnit.label}</Label>
             <RadioGroup defaultValue={unit} onValueChange={(value) => setUnit(value as 'km' | 'mi')} className="flex gap-4">
                <div className='flex items-center space-x-2'>
                    <RadioGroupItem value="km" id="km" />
                    <Label htmlFor="km">{t.filters.distanceUnit.km}</Label>
                </div>
                <div className='flex items-center space-x-2'>
                    <RadioGroupItem value="mi" id="mi" />
                    <Label htmlFor="mi">{t.filters.distanceUnit.mi}</Label>
                </div>
             </RadioGroup>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label htmlFor="distance" className="text-lg font-semibold">{t.filters.maxDistance.label}</Label>
              <span className="text-lg font-bold text-primary">{currentDistance} {unit}</span>
            </div>
            <Slider
              id="distance"
              min={1}
              max={maxDistance}
              step={1}
              value={[currentDistance]}
              onValueChange={(value) => setDistance(value[0])}
            />
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
               <Label htmlFor="age" className="text-lg font-semibold">{t.filters.ageRange.label}</Label>
               <span className="text-lg font-bold text-primary">{ageRange[0]} - {ageRange[1]}</span>
            </div>
            <Slider
              id="age"
              min={18}
              max={65}
              step={1}
              value={ageRange}
              onValueChange={handleAgeChange}
            />
          </div>
          <div className="space-y-4">
            <Label htmlFor="gender-filter" className="text-lg font-semibold">{t.filters.gender.label}</Label>
            <Select value={gender} onValueChange={setGender}>
                <SelectTrigger id="gender-filter">
                    <SelectValue placeholder={t.filters.gender.placeholder} />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">{t.filters.gender.options.all}</SelectItem>
                    <SelectItem value="woman">{t.filters.gender.options.woman}</SelectItem>
                    <SelectItem value="man">{t.filters.gender.options.man}</SelectItem>
                    <SelectItem value="non-binary">{t.filters.gender.options.nonBinary}</SelectItem>
                </SelectContent>
            </Select>
          </div>
           <div className="space-y-4">
            <Label className="text-lg font-semibold">{t.filters.relationship.label}</Label>
            <div className='space-y-2'>
                {relationshipGoalOptions.map((goal) => (
                    <div key={goal.id} className="flex items-center space-x-2">
                        <Checkbox
                            id={`goal-${goal.id}`}
                            checked={relationshipGoals.includes(goal.id)}
                            onCheckedChange={(checked) => handleRelationshipGoalChange(goal.id, !!checked)}
                        />
                        <Label htmlFor={`goal-${goal.id}`} className="font-normal">{goal.label}</Label>
                    </div>
                ))}
            </div>
          </div>
          <div className="space-y-4">
            <Label htmlFor="orientation-filter" className="text-lg font-semibold">{t.filters.orientation.label}</Label>
            <Select value={orientation} onValueChange={setOrientation}>
                <SelectTrigger id="orientation-filter">
                    <SelectValue placeholder={t.filters.orientation.placeholder} />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">{t.filters.orientation.options.all}</SelectItem>
                    <SelectItem value="straight">{t.filters.orientation.options.straight}</SelectItem>
                    <SelectItem value="gay">{t.filters.orientation.options.gay}</SelectItem>
                    <SelectItem value="lesbian">{t.filters.orientation.options.lesbian}</SelectItem>
                    <SelectItem value="bisexual">{t.filters.orientation.options.bisexual}</SelectItem>
                    <SelectItem value="asexual">{t.filters.orientation.options.asexual}</SelectItem>
                    <SelectItem value="pansexual">{t.filters.orientation.options.pansexual}</SelectItem>
                </SelectContent>
            </Select>
          </div>
        </div>
        <SheetFooter>
          <Button onClick={onClose} className="w-full" size="lg">{t.filters.applyButton}</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
