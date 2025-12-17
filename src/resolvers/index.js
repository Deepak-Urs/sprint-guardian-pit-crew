import Resolver from '@forge/resolver';

const resolver = new Resolver();

// Existing resolver (kept)
resolver.define('getText', (req) => {
  console.log(req);
  return 'Hello, world!';
});

export const handler = resolver.getDefinitions();
