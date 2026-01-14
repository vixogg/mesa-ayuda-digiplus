"use client"; // Obligatorio para usar interactividad

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Mail, LockKeyhole } from "lucide-react";
import Image from 'next/image';

export default function LoginPage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Evita errores de hidratación esperando a que el componente cargue
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    // bg-white para modo claro, dark:bg-slate-900 para modo oscuro
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4 transition-colors duration-500">
      
      {/* Botón Flotante en la esquina */}
      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="absolute top-6 right-6 p-3 rounded-full bg-white dark:bg-slate-800 shadow-lg border border-slate-200 dark:border-slate-700 hover:scale-110 transition-all text-slate-800 dark:text-yellow-400"
      >
        {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      <div className="max-w-md w-full bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-8 border border-slate-100 dark:border-slate-700">
        <div className="text-center mb-8">
          <Image 
            src={theme === 'dark' ? '/logo-digi-plus-blanco.png' : '/logo-digi-plus-negro.png'} 
            alt="Logo DigiPlus" 
            width={200} 
            height={50} 
            className="mx-auto mb-4 transition-opacity duration-300"
          />
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">
            Mesa de Ayuda - Iniciar Sesión
          </p>
        </div>
        
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Correo Electrónico</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
              <input 
                type="email" 
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl py-2.5 px-10 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                placeholder="usuario@digiplus.cl"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Contraseña</label>
            <div className="relative">
              <LockKeyhole className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
              <input 
                type="password" 
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl py-2.5 px-10 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-emerald-900/20 active:scale-95">
            Entrar al Sistema
          </button>
        </form>
      </div>
    </div>
  );
}