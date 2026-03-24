import { useState, useEffect, useCallback } from 'react';
import type { Cliente } from '../types';

const STORAGE_KEY = 'visio_barber_clientes';

function loadClientes(): Cliente[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveClientes(clientes: Cliente[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clientes));
}

export function useClientes() {
  const [clientes, setClientes] = useState<Cliente[]>(() => loadClientes());

  useEffect(() => {
    saveClientes(clientes);
  }, [clientes]);

  const addCliente = useCallback((cliente: Omit<Cliente, 'id' | 'criadoEm' | 'atualizadoEm' | 'totalVereditos'>) => {
    const novo: Cliente = {
      ...cliente,
      id: crypto.randomUUID(),
      criadoEm: new Date().toISOString(),
      atualizadoEm: new Date().toISOString(),
      totalVereditos: 0,
    };
    setClientes(prev => [novo, ...prev]);
    return novo;
  }, []);

  const updateCliente = useCallback((id: string, updates: Partial<Cliente>) => {
    setClientes(prev =>
      prev.map(c =>
        c.id === id ? { ...c, ...updates, atualizadoEm: new Date().toISOString() } : c
      )
    );
  }, []);

  const deleteCliente = useCallback((id: string) => {
    setClientes(prev => prev.filter(c => c.id !== id));
  }, []);

  const getCliente = useCallback((id: string) => {
    return loadClientes().find(c => c.id === id);
  }, []);

  const incrementVereditos = useCallback((id: string) => {
    setClientes(prev =>
      prev.map(c =>
        c.id === id
          ? { ...c, totalVereditos: c.totalVereditos + 1, atualizadoEm: new Date().toISOString() }
          : c
      )
    );
  }, []);

  return { clientes, addCliente, updateCliente, deleteCliente, getCliente, incrementVereditos };
}
