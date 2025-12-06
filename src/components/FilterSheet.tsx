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

export default function FilterSheet() {
  const { isOpen, onClose, distance, setDistance, ageRange, setAgeRange, unit, setUnit } = useFilterStore();

  const handleAgeChange = (newRange: number[]) => {
    const updatedRange = [Math.max(18, newRange[0]), newRange[1]];
    setAgeRange(updatedRange as [number, number]);
  };

  const maxDistance = unit === 'km' ? 100 : Math.round(100 / MI_TO_KM);
  const currentDistance = Math.min(distance, maxDistance);

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Filtrar Perfis</SheetTitle>
          <SheetDescription>
            Encontre as pessoas certas para si ajustando as suas preferências.
          </SheetDescription>
        </SheetHeader>
        <div className="py-8 space-y-8">
          <div className="space-y-4">
             <Label className="text-lg font-semibold">Unidade de Distância</Label>
             <RadioGroup defaultValue={unit} onValueChange={(value) => setUnit(value as 'km' | 'mi')} className="flex gap-4">
                <div className='flex items-center space-x-2'>
                    <RadioGroupItem value="km" id="km" />
                    <Label htmlFor="km">Quilómetros</Label>
                </div>
                <div className='flex items-center space-x-2'>
                    <RadioGroupItem value="mi" id="mi" />
                    <Label htmlFor="mi">Milhas</Label>
                </div>
             </RadioGroup>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label htmlFor="distance" className="text-lg font-semibold">Distância Máxima</Label>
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
               <Label htmlFor="age" className="text-lg font-semibold">Idade</Label>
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
        </div>
        <SheetFooter>
          <Button onClick={onClose} className="w-full" size="lg">Aplicar Filtros</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
