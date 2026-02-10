import React, { useState } from 'react';
import { User, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Logo } from './Logo';

export const LoginPage: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login delay
    setTimeout(() => {
      setIsLoading(false);
      alert("Connexion simulée réussie !");
    }, 1500);
  };

  return (
    <div className="w-full max-w-[420px] relative z-10 flex flex-col">
      <Logo />

      <div className="bg-white rounded-[2rem] shadow-card p-8 sm:p-10 w-full animate-in fade-in zoom-in duration-500">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Connexion</h2>
          <p className="text-sm text-gray-500 leading-relaxed">
            Saisissez vos identifiants pour accéder à votre tableau de bord de performance.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input 
            label="NOM D'UTILISATEUR"
            type="text"
            placeholder="nom.agent"
            icon={<User size={18} />}
            required
          />

          <div className="space-y-1">
            <div className="flex justify-end">
              <a href="#" className="text-xs font-semibold text-brand-red hover:text-red-700 transition-colors">
                Oublié ?
              </a>
            </div>
            <Input 
              label="MOT DE PASSE"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••••••"
              icon={<Lock size={18} />}
              required
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="hover:text-brand-red transition-colors focus:outline-none"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              }
            />
          </div>

          <Button type="submit" fullWidth disabled={isLoading}>
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Connexion...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                Connexion au tableau de bord
                <ArrowRight size={18} strokeWidth={2.5} />
              </span>
            )}
          </Button>
        </form>

        <div className="mt-8 pt-8 border-t border-gray-100 flex flex-col gap-6">
          <div className="flex items-center justify-center">
             <span className="text-[10px] font-bold text-gray-400 bg-gray-50 px-3 py-1 rounded-full uppercase tracking-wider">
               SSO D'ENTREPRISE
             </span>
          </div>

          <p className="text-center text-sm text-gray-500">
            Vous n'avez pas de compte ?{' '}
            <a href="#" className="font-bold text-brand-red hover:underline decoration-2 underline-offset-2">
              Créer un compte
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};