import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { loadAnalytics } from "@/lib/analytics";

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) {
      setIsVisible(true);
    } else {
      loadAnalytics();
    }
  }, []);

  const acceptAll = () => {
    localStorage.setItem("cookie_consent", JSON.stringify({
      necessary: true,
      analytics: true,
      marketing: true,
      timestamp: new Date().toISOString()
    }));
    loadAnalytics();
    setIsVisible(false);
  };

  const acceptNecessary = () => {
    localStorage.setItem("cookie_consent", JSON.stringify({
      necessary: true,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString()
    }));
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] bg-white border-t border-gray-200 shadow-lg p-4 md:p-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex-1 pr-4">
            <h4 className="font-semibold text-gray-900 mb-1">Utilizamos cookies</h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              Este site utiliza cookies para melhorar sua experiência, analisar o tráfego e personalizar conteúdo. 
              Ao clicar em "Aceitar todos", você consente com o uso de cookies analíticos e de marketing. 
              Consulte nossa{" "}
              <Link href="/privacidade" className="text-primary hover:underline">
                Política de Privacidade
              </Link>{" "}
              para mais informações.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
            <Button
              data-testid="button-cookie-necessary"
              variant="outline"
              onClick={acceptNecessary}
              className="border-gray-300 text-gray-700 hover:bg-gray-100"
            >
              Apenas necessários
            </Button>
            <Button
              data-testid="button-cookie-accept"
              onClick={acceptAll}
              className="bg-primary hover:bg-primary/90 text-white"
            >
              Aceitar todos
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
