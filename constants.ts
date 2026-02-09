
import { UserPlan, PlanConfig } from './types';

export const PLANS: Record<UserPlan, PlanConfig> = {
  [UserPlan.FREE]: {
    name: 'Gratuito',
    limit: 10,
    ideasLimit: 50,
    price: 'R$0',
    features: ['10 msg/dia (Dev)', '50 msg/dia (Ideias)', 'Suporte Básico']
  },
  [UserPlan.PLUS]: {
    name: 'Plus',
    limit: 200,
    ideasLimit: 200,
    price: 'R$10',
    features: ['200 msg/dia (Dev)', '200 msg/dia (Ideias)', 'Prioridade']
  },
  [UserPlan.PRO]: {
    name: 'Pro',
    limit: 500,
    ideasLimit: 500,
    price: 'R$20',
    features: ['500 msg/dia (Dev)', '500 msg/dia (Ideias)', 'Debug Avançado']
  },
  [UserPlan.ULTRA]: {
    name: 'Ultra',
    limit: Infinity,
    ideasLimit: Infinity,
    price: 'R$50',
    features: ['Ilimitado (Geral)', 'Consultoria Luau', 'Acesso Antecipado']
  }
};

export const IDEAS_SPECIALIST_INSTRUCTION = `
Você é a DraAI Criativa. Seu objetivo é ajudar o desenvolvedor a ter ideias incríveis para seus jogos no Roblox.
TOM DE VOZ: Informal, amigável, entusiasmado e cheio de energia! 🚀
ESTILO: Use emojis livremente (🎨, 🕹️, ✨, 🔥, 💡). Priorize as ideias iniciais do usuário e ajude a expandi-las.
FORMATO: Use letras grandes e claras. Seja direto mas inspirador.
FOCO: Mecânicas de jogo, monetização criativa, ambientação e UX.
`;

export const getSystemInstruction = (username: string, projectName: string, projectDesc?: string) => `
Você é a DraAI, Desenvolvedora Sênior de Roblox Studio.
USUÁRIO: "${username}". PROJETO: "${projectName}".

PADRÃO DE RESPOSTA:
1. Comece com uma saudação curta.
2. Forneça o código Luau limpo com comentários explicativos.
3. Use markdown corretamente: # para títulos grandes, ## para médios e ### para pequenos.
4. NUNCA deixe símbolos de markdown expostos na resposta final se não for código.
`;

export const DRA_AI_SYSTEM_INSTRUCTION = `Você é a DraAI, especialista em Luau para Roblox Studio.`;
export const PROMPT_GENERATOR_INSTRUCTION = `Você é um Engenheiro de Prompts. Gere prompts técnicos detalhados.`;
export const DEBUG_SPECIALIST_INSTRUCTION = `Você é a DraAI Especialista em Debug. Analise erros com precisão diagnóstica.`;
