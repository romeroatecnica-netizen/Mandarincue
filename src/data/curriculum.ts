import { SITUATIONS_PART_1 } from './situationsPart1';
import { SITUATIONS_PART_2 } from './situationsPart2';
import type { Lesson, Situation } from '../types/course';

export const SITUATIONS: Situation[] = [...SITUATIONS_PART_1, ...SITUATIONS_PART_2];

export const ALL_LESSONS: Lesson[] = SITUATIONS.flatMap((s) => s.lessons);

export const TOTAL_LESSONS = ALL_LESSONS.length; // 24

export const TOTAL_PHRASES = ALL_LESSONS.reduce((acc, l) => acc + l.phrases.length, 0); // 96
