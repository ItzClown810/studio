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

export default function FilterSheet() {
  const { isOpen, onClose, distance, setDistance, ageRange, setAgeRange, unit, setUnit, gender, setGender, orientation, setOrientation } = useFilterStore();
  const { t } = useTranslation();

  const handleAgeChange = (newRange: number[]) => {
    const updatedRange = [Math.max(18, newRange[0]), newRange[1]];
    setAgeRange(updatedRange as [number, number]);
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
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="woman">Woman</SelectItem>
                    <SelectItem value="man">Man</SelectItem>
                    <SelectItem value="non-binary">Non-binary</SelectItem>
                </SelectContent>
            </Select>
          </div>
          <div className="space-y-4">
            <Label htmlFor="orientation-filter" className="text-lg font-semibold">{t.filters.orientation.label}</Label>
            <Select value={orientation} onValueChange={setOrientation}>
                <SelectTrigger id="orientation-filter">
                    <SelectValue placeholder={t.filters.orientation.placeholder} />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="straight">Straight</SelectItem>
                    <SelectItem value="gay">Gay</SelectItem>
                    <SelectItem value="lesbian">Lesbian</SelectItem>
                    <SelectItem value="bisexual">Bisexual</SelectItem>
                    <SelectItem value="asexual">Asexual</SelectItem>
                    <SelectItem value="pansexual">Pansexual</SelectItem>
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
