"use client";

import { useState } from "react";

export interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  context: string;
  level?: string;
}

// Substitua os textos abaixo pelas avaliações reais dos alunos da Bruna
const REVIEWS: ReviewItem[] = [
  {
    id: "review-1",
    quote:
      "Espaço reservado para depoimento real de aluno sobre ganhar confiança na conversação e perder o medo de errar.",
    author: "Nome do aluno 1",
    context: "Aulas de Conversação",
    level: "B1",
  },
  {
    id: "review-2",
    quote:
      "Espaço reservado para depoimento real sobre entrevistas internacionais, reuniões de trabalho ou apresentações em inglês.",
    author: "Nome do aluno 2",
    context: "Inglês para Carreira",
    level: "B2",
  },
  {
    id: "review-3",
    quote:
      "Espaço reservado para depoimento real sobre a didática acolhedora da Bruna e o plano de aula personalizado.",
    author: "Nome do aluno 3",
    context: "Aulas individuais (1:1)",
    level: "A2",
  },
  {
    id: "review-4",
    quote:
      "Espaço reservado para depoimento real sobre preparação para viagens, intercâmbio ou exames como IELTS e TOEFL.",
    author: "Nome do aluno 4",
    context: "Viagens & Exames",
    level: "C1",
  },
  {
    id: "review-5",
    quote:
      "Espaço reservado para depoimento real destacando a evolução semana a semana em um ambiente leve e seguro.",
    author: "Nome do aluno 5",
    context: "Conversação na Prática",
    level: "B2",
  },
];

function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <figure className="flex w-[300px] shrink-0 flex-col justify-between rounded-2xl border border-[#E5DDD2] bg-white p-5 shadow-[0_6px_20px_rgba(31,29,26,0.05)] sm:w-[350px] sm:p-6">
      <div>
        <div
          aria-hidden="true"
          className="flex items-center gap-0.5 text-sm text-[#C85A44]"
        >
          <span>★</span>
          <span>★</span>
          <span>★</span>
          <span>★</span>
          <span>★</span>
        </div>
        <blockquote className="mt-3 text-sm leading-relaxed text-[#1F1D1A]">
          “{review.quote}”
        </blockquote>
      </div>

      <figcaption className="mt-5 flex items-center justify-between gap-3 border-t border-[#E5DDD2] pt-3.5">
        <div className="min-w-0">
          <span className="block truncate text-sm font-semibold text-[#1F1D1A]">
            {review.author}
          </span>
          <span className="block truncate text-xs text-[#5C554D]">
            {review.context}
          </span>
        </div>
        {review.level ? (
          <span className="inline-flex shrink-0 items-center rounded-full bg-[#E7EDE0] px-2.5 py-0.5 text-xs font-semibold text-[#5E7146]">
            {review.level}
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}

export function ReviewsCarousel() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Avaliações de alunos"
      className="border-y border-[#E5DDD2] bg-[#F2ECE3] py-10 sm:py-12"
    >
      <div className="mx-auto mb-6 flex max-w-285 flex-wrap items-center justify-between gap-3 px-6 sm:px-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5E7146]">
            Avaliações de alunos
          </p>
          <h2 className="font-display mt-1 text-xl font-bold text-[#1F1D1A] sm:text-2xl">
            Quem já faz aula na UNA
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          className="inline-flex min-h-9 items-center justify-center rounded-full border border-[#CFC3B4] bg-white px-4 py-1.5 text-xs font-semibold text-[#1F1D1A] transition hover:bg-[#FAF7F2] cursor-pointer"
        >
          {paused ? "Retomar rotação" : "Pausar rotação"}
        </button>
      </div>

      <div className="reviews-marquee-viewport px-6 sm:px-0">
        <div
          className="reviews-marquee-track"
          data-paused={paused ? "true" : "false"}
        >
          <div className="flex shrink-0 gap-5 pr-5">
            {REVIEWS.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>

          <div className="flex shrink-0 gap-5 pr-5" aria-hidden="true">
            {REVIEWS.map((review) => (
              <ReviewCard key={`${review.id}-dup`} review={review} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
