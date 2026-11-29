import type { ServiceRequest } from '../../contract/types';
import { nextId } from '../db';

const DAY = 86_400_000;

/** Shared factory so every domain creates requests with the same shape. */
export function newRequest(
  kind: string,
  title: string,
  steps: string[],
  userId: string,
): ServiceRequest {
  return {
    id: nextId('sr'),
    userId,
    kind,
    title,
    tracking: `SR-${Math.floor(7000 + Math.random() * 999)}`,
    status: 'open',
    createdAt: new Date().toISOString(),
    steps: steps.map((step, index) => ({
      title: step,
      date: new Date(Date.now() + index * 2 * DAY).toISOString(),
      done: index === 0,
    })),
  };
}
