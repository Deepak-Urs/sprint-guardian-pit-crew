import Resolver from '@forge/resolver';

const resolver = new Resolver();

resolver.define('getText', (req) => {
  return 'Hello, world!';
});

// 🔹 Action handler stub (required by manifest)
resolver.define('postRiskComment', async (req) => {
  console.log('postRiskComment called', req);

  return {
    success: true
  };
});

export const handler = resolver.getDefinitions();
