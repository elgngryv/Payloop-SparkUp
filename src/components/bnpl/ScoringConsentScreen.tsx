import { useState } from "react";
import { MobileFrame } from "../MobileFrame";
import { AppBar } from "../AppBar";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { ScrollArea } from "../ui/scroll-area";
import { Shield } from "lucide-react";

interface ScoringConsentScreenProps {
  onConsent: () => void;
  onBack: () => void;
}

export function ScoringConsentScreen({ onConsent, onBack }: ScoringConsentScreenProps) {
  const [isAgreed, setIsAgreed] = useState(false);

  return (
    <MobileFrame>
      <AppBar title="Kredit qiymətləndirməsi" onBack={onBack} />
      
      <ScrollArea className="flex-1">
        <div className="p-6 space-y-6">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Shield className="w-10 h-10 text-primary" />
            </div>
            <h2 className="mb-2">Kredit limiti al</h2>
            <p className="text-muted-foreground">
              Kredit limitinizi öyrənmək üçün qiymətləndirmə prosesini başladın
            </p>
          </div>

          <div className="bg-muted p-4 rounded-lg space-y-3">
            <h4>Nə məlumat toplanır?</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <span>•</span>
                <span>Şəxsiyyət məlumatları (ad, soyad, FİN)</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span>Əlaqə məlumatları</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span>Gəlir məlumatları</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span>Kredit tarixi (Kredit Bürosu)</span>
              </li>
            </ul>
          </div>

          <div className="bg-muted p-4 rounded-lg space-y-3">
            <h4>Məlumatlarınız təhlükəsizdir</h4>
            <p className="text-sm text-muted-foreground">
              Bütün məlumatlar şifrələnərək saxlanılır və üçüncü tərəflərlə paylaşılmır. 
              Yalnız kredit qiymətləndirməsi üçün istifadə olunur.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Checkbox 
                id="consent" 
                checked={isAgreed}
                onCheckedChange={(checked) => setIsAgreed(checked as boolean)}
                className="mt-1"
              />
              <label htmlFor="consent" className="text-sm leading-relaxed cursor-pointer">
                <a href="#" className="text-primary underline">İstifadəçi razılaşması</a> və{" "}
                <a href="#" className="text-primary underline">Məxfilik siyasəti</a> ilə 
                tanış oldum və qəbul edirəm. Məlumatlarımın kredit qiymətləndirməsi üçün 
                istifadəsinə razılıq verirəm.
              </label>
            </div>
          </div>
        </div>
      </ScrollArea>

      <div className="p-6 border-t border-border">
        <Button 
          className="w-full h-12" 
          onClick={onConsent}
          disabled={!isAgreed}
        >
          Qiymətləndirməyə başla
        </Button>
      </div>
    </MobileFrame>
  );
}
