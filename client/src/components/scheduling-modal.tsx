import { useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Loader2 } from "lucide-react";
import { loadRecaptcha, getRecaptchaToken, RECAPTCHA_SITE_KEY } from "@/lib/analytics";

interface SchedulingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SchedulingModal({ open, onOpenChange }: SchedulingModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    patrimony: "",
    objective: "",
  });
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (open && RECAPTCHA_SITE_KEY) {
      loadRecaptcha();
    }
  }, [open]);

  const mutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      let recaptchaToken: string | null = null;
      if (RECAPTCHA_SITE_KEY) {
        recaptchaToken = await getRecaptchaToken('scheduling_form');
      }
      const response = await fetch("/api/leads/scheduling", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, recaptchaToken }),
      });
      if (!response.ok) throw new Error("Erro ao enviar");
      return response.json();
    },
    onSuccess: () => {
      setSuccess(true);
      setFormData({ name: "", email: "", phone: "", patrimony: "", objective: "" });
      // Track conversion events
      import('@/lib/analytics').then(({ trackLead }) => {
        trackLead('Agendamento');
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  const handleClose = () => {
    onOpenChange(false);
    setTimeout(() => {
      setSuccess(false);
      mutation.reset();
    }, 300);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        {success ? (
          <div className="py-8 text-center space-y-4">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-primary" />
            </div>
            <DialogHeader>
              <DialogTitle className="text-2xl">Solicitação Enviada!</DialogTitle>
              <DialogDescription className="text-base">
                Obrigado pelo seu interesse. Entrarei em contato em breve para agendarmos nossa conversa.
              </DialogDescription>
            </DialogHeader>
            <Button data-testid="button-modal-close" onClick={handleClose} className="mt-4 bg-primary hover:bg-primary/90">
              Fechar
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl">Agende uma Reunião</DialogTitle>
              <DialogDescription>
                Preencha os dados abaixo e entrarei em contato para agendarmos uma conversa estratégica sobre seus objetivos financeiros.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome completo *</Label>
                <Input
                  id="name"
                  data-testid="input-name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="Seu nome"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">E-mail *</Label>
                <Input
                  id="email"
                  type="email"
                  data-testid="input-email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  placeholder="seu@email.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Telefone / WhatsApp *</Label>
                <Input
                  id="phone"
                  data-testid="input-phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  placeholder="(00) 00000-0000"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="patrimony">Patrimônio estimado</Label>
                <Select
                  value={formData.patrimony}
                  onValueChange={(value) => setFormData({ ...formData, patrimony: value })}
                >
                  <SelectTrigger data-testid="select-patrimony">
                    <SelectValue placeholder="Selecione uma faixa" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ate-500k">Até R$ 500 mil</SelectItem>
                    <SelectItem value="500k-1m">R$ 500 mil a R$ 1 milhão</SelectItem>
                    <SelectItem value="1m-5m">R$ 1 milhão a R$ 5 milhões</SelectItem>
                    <SelectItem value="5m-10m">R$ 5 milhões a R$ 10 milhões</SelectItem>
                    <SelectItem value="acima-10m">Acima de R$ 10 milhões</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="objective">Qual seu principal objetivo?</Label>
                <Textarea
                  id="objective"
                  data-testid="input-objective"
                  value={formData.objective}
                  onChange={(e) => setFormData({ ...formData, objective: e.target.value })}
                  placeholder="Descreva brevemente seus objetivos financeiros..."
                  rows={3}
                />
              </div>
              <Button
                type="submit"
                data-testid="button-submit-scheduling"
                className="w-full bg-primary hover:bg-primary/90 text-white py-6"
                disabled={mutation.isPending}
              >
                {mutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  "Solicitar Agendamento"
                )}
              </Button>
              {mutation.isError && (
                <p className="text-red-500 text-sm text-center">
                  Ocorreu um erro. Por favor, tente novamente.
                </p>
              )}
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
