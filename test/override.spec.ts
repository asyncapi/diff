import { diff } from '../src/main';

describe('override', () => {
  it.each(['2.0.0', '3.0.0'])('does not carry over to later %s diffs', (asyncapi) => {
    const first = { asyncapi, info: { title: 'a', version: '1' } };
    const second = { asyncapi, info: { title: 'a' } };
    const types = (config = {}) =>
      (diff(first, second, config).getOutput() as any).changes.map(
        (change: any) => change.type
      );
    const override = {
      '/info/version': {
        add: 'non-breaking',
        remove: 'non-breaking',
        edit: 'non-breaking',
      },
    } as const;

    expect(types()).toEqual(['breaking']);
    expect(types({ override })).toEqual(['non-breaking']);
    expect(types()).toEqual(['breaking']);
  });
});
