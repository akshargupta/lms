import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const textAtom = z.object({
  type: z.literal('text'),
  content: z.string(),
});

const imageAtom = z.object({
  type: z.literal('image'),
  src: z.string(),
  alt: z.string(),
  caption: z.string().optional(),
});

const quizAtom = z.object({
  type: z.literal('quiz'),
  question: z.string(),
  choices: z.array(z.string()).min(2),
  correct: z.number().int().nonnegative(),
  explanation: z.string().optional(),
});

export const atomSchema = z.discriminatedUnion('type', [
  textAtom,
  imageAtom,
  quizAtom,
]);

export type Atom = z.infer<typeof atomSchema>;

const courses = defineCollection({
  loader: glob({ pattern: '*/course.yaml', base: './src/content/courses' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    modules: z.array(z.string()),
  }),
});

const modules = defineCollection({
  loader: glob({ pattern: '*/modules/*/module.yaml', base: './src/content/courses' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    pages: z.array(z.string()),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*/modules/*/pages/*.yaml', base: './src/content/courses' }),
  schema: z.object({
    title: z.string(),
    atoms: z.array(atomSchema),
  }),
});

export const collections = { courses, modules, pages };
