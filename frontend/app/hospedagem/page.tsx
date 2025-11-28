'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

interface ItemHospedagem {
  id: number;
  nome: string;
  tipo: 'quarto' | 'area';
  foto: string;
  preco: number;
  capacidade: number;
  comodidades: string[];
}

const itensHospedagem: ItemHospedagem[] = [
  {
    id: 1,
    nome: 'Quarto Standard',
    tipo: 'quarto',
    foto: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
    preco: 150,
    capacidade: 2,
    comodidades: ['Wi-Fi', 'Ar-condicionado', 'TV'],
  },
  {
    id: 2,
    nome: 'Quarto Deluxe',
    tipo: 'quarto',
    foto: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
    preco: 250,
    capacidade: 2,
    comodidades: ['Wi-Fi', 'Ar-condicionado', 'TV', 'Vista para o mar', 'Café da manhã'],
  },
  {
    id: 3,
    nome: 'Suíte Master',
    tipo: 'quarto',
    foto: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
    preco: 350,
    capacidade: 4,
    comodidades: ['Wi-Fi', 'Ar-condicionado', 'TV', 'Vista para o mar', 'Café da manhã', 'Hidromassagem'],
  },
  {
    id: 4,
    nome: 'Quarto Familiar',
    tipo: 'quarto',
    foto: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
    preco: 300,
    capacidade: 5,
    comodidades: ['Wi-Fi', 'Ar-condicionado', 'TV', 'Café da manhã'],
  },
  {
    id: 5,
    nome: 'Piscina',
    tipo: 'area',
    foto: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
    preco: 0,
    capacidade: 20,
    comodidades: ['Área comum', 'Acesso livre'],
  },
  {
    id: 6,
    nome: 'Área de Lazer',
    tipo: 'area',
    foto: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800',
    preco: 0,
    capacidade: 30,
    comodidades: ['Área comum', 'Acesso livre', 'Wi-Fi'],
  },
  {
    id: 7,
    nome: 'Quarto Presidencial',
    tipo: 'quarto',
    foto: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800',
    preco: 500,
    capacidade: 2,
    comodidades: ['Wi-Fi', 'Ar-condicionado', 'TV', 'Vista para o mar', 'Café da manhã', 'Hidromassagem', 'Varanda privativa'],
  },
  {
    id: 8,
    nome: 'Quarto Econômico',
    tipo: 'quarto',
    foto: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
    preco: 100,
    capacidade: 1,
    comodidades: ['Wi-Fi', 'Ventilador'],
  },
];

export default function Hospedagem() {
  const [filtroTipo, setFiltroTipo] = useState<'todos' | 'quarto' | 'area'>('todos');
  const [ordemPreco, setOrdemPreco] = useState<'crescente' | 'decrescente' | 'nenhum'>('nenhum');
  const [faixaPreco, setFaixaPreco] = useState<[number, number]>([0, 1000]);
  const [capacidade, setCapacidade] = useState<number | null>(null);
  const [comodidadesSelecionadas, setComodidadesSelecionadas] = useState<string[]>([]);

  const todasComodidades = Array.from(new Set(itensHospedagem.flatMap(item => item.comodidades)));

  const itensFiltrados = itensHospedagem.filter(item => {
    // Filtro de tipo
    if (filtroTipo !== 'todos' && item.tipo !== filtroTipo) return false;

    // Filtro de faixa de preço
    if (item.preco < faixaPreco[0] || item.preco > faixaPreco[1]) return false;

    // Filtro de capacidade
    if (capacidade !== null) {
      if (capacidade === 1 && item.capacidade > 2) return false;
      if (capacidade === 2 && (item.capacidade < 3 || item.capacidade > 4)) return false;
      if (capacidade === 3 && item.capacidade < 5) return false;
    }

    // Filtro de comodidades
    if (comodidadesSelecionadas.length > 0) {
      const temTodasComodidades = comodidadesSelecionadas.every(comodidade =>
        item.comodidades.includes(comodidade)
      );
      if (!temTodasComodidades) return false;
    }

    return true;
  }).sort((a, b) => {
    if (ordemPreco === 'crescente') return a.preco - b.preco;
    if (ordemPreco === 'decrescente') return b.preco - a.preco;
    return 0;
  });

  const toggleComodidade = (comodidade: string) => {
    setComodidadesSelecionadas(prev =>
      prev.includes(comodidade)
        ? prev.filter(c => c !== comodidade)
        : [...prev, comodidade]
    );
  };

  const resetarFiltros = () => {
    setFiltroTipo('todos');
    setOrdemPreco('nenhum');
    setFaixaPreco([0, 1000]);
    setCapacidade(null);
    setComodidadesSelecionadas([]);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Hospedagem</h1>
            <p className="text-xl text-gray-600">
              Escolha o ambiente perfeito para sua estadia
            </p>
          </div>

          {/* Filtros */}
          <div className="bg-white rounded-lg shadow-md p-4 mb-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <h2 className="text-lg font-semibold text-gray-800">Filtros</h2>
              <button
                onClick={resetarFiltros}
                className="text-sm text-primary-600 hover:text-primary-700"
              >
                Limpar filtros
              </button>
            </div>

            {/* Filtros Simples */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo
              </label>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setFiltroTipo('todos')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    filtroTipo === 'todos'
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Todos
                </button>
                <button
                  onClick={() => setFiltroTipo('quarto')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    filtroTipo === 'quarto'
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Quartos
                </button>
                <button
                  onClick={() => setFiltroTipo('area')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    filtroTipo === 'area'
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Áreas Externas
                </button>
              </div>
            </div>

            {/* Filtros Avançados */}
            <div className="space-y-4">
              {/* Preço - Ordem */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ordenar por Preço
                </label>
                <select
                  value={ordemPreco}
                  onChange={(e) => setOrdemPreco(e.target.value as any)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500"
                >
                  <option value="nenhum">Sem ordenação</option>
                  <option value="crescente">Menor para Maior</option>
                  <option value="decrescente">Maior para Menor</option>
                </select>
              </div>

              {/* Preço - Faixa */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Faixa de Preço: R$ {faixaPreco[0]} - R$ {faixaPreco[1]}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    min="0"
                    max="1000"
                    value={faixaPreco[0]}
                    onChange={(e) => setFaixaPreco([parseInt(e.target.value) || 0, faixaPreco[1]])}
                    className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500"
                    placeholder="Mínimo"
                  />
                  <input
                    type="number"
                    min="0"
                    max="1000"
                    value={faixaPreco[1]}
                    onChange={(e) => setFaixaPreco([faixaPreco[0], parseInt(e.target.value) || 1000])}
                    className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500"
                    placeholder="Máximo"
                  />
                </div>
              </div>

              {/* Capacidade */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Capacidade
                </label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setCapacidade(capacidade === 1 ? null : 1)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      capacidade === 1
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    1-2 pessoas
                  </button>
                  <button
                    onClick={() => setCapacidade(capacidade === 2 ? null : 2)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      capacidade === 2
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    3-4 pessoas
                  </button>
                  <button
                    onClick={() => setCapacidade(capacidade === 3 ? null : 3)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      capacidade === 3
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    5+ pessoas
                  </button>
                </div>
              </div>

              {/* Comodidades */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Comodidades
                </label>
                <div className="flex flex-wrap gap-2">
                  {todasComodidades.map(comodidade => (
                    <button
                      key={comodidade}
                      onClick={() => toggleComodidade(comodidade)}
                      className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                        comodidadesSelecionadas.includes(comodidade)
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {comodidade}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Grid de Cards */}
          <div className="mb-4">
            <p className="text-gray-600">
              {itensFiltrados.length} {itensFiltrados.length === 1 ? 'item encontrado' : 'itens encontrados'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {itensFiltrados.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.foto}
                    alt={item.nome}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <span className="bg-primary-600 text-white px-2 py-1 rounded text-xs font-semibold">
                      {item.tipo === 'quarto' ? 'Quarto' : 'Área'}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{item.nome}</h3>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-2xl font-bold text-primary-600">
                        {item.preco > 0 ? `R$ ${item.preco}` : 'Grátis'}
                      </p>
                      <p className="text-sm text-gray-500">por noite</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Capacidade</p>
                      <p className="text-lg font-semibold text-gray-800">{item.capacidade} {item.capacidade === 1 ? 'pessoa' : 'pessoas'}</p>
                    </div>
                  </div>
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-1">Comodidades:</p>
                    <div className="flex flex-wrap gap-1">
                      {item.comodidades.slice(0, 3).map((comodidade, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                        >
                          {comodidade}
                        </span>
                      ))}
                      {item.comodidades.length > 3 && (
                        <span className="text-xs text-gray-500">+{item.comodidades.length - 3}</span>
                      )}
                    </div>
                  </div>
                  <Link
                    href="/reserva"
                    className="block w-full bg-primary-600 text-white text-center py-2 px-4 rounded-md font-semibold hover:bg-primary-700 transition-colors"
                  >
                    Reservar
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {itensFiltrados.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">Nenhum item encontrado com os filtros selecionados.</p>
              <button
                onClick={resetarFiltros}
                className="mt-4 text-primary-600 hover:text-primary-700 font-medium"
              >
                Limpar filtros
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}




