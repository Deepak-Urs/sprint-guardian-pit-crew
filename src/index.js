export { handler } from './resolvers';

// Stub required by Forge action
export const postRiskComment = async () => {
  return {
    body: JSON.stringify({ ok: true })
  };
};
