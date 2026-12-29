import classifier from '../src/classifier';
import { standard as standardV3 } from '../src/standards/v3';
import { OverrideStandard } from '../src/types';

import {
  correctClassification,
  demoStandard,
  unclassifiedChange,
} from './fixtures/classifier.fixtures';

describe('classifier', () => {
  test('should return unclassified in case of empty standard', () => {
    expect(classifier({} as OverrideStandard, '/some/path')).toStrictEqual(
      unclassifiedChange
    );
  });

  test('should return the correct classification with correct path', () => {
    expect(
      classifier(demoStandard as OverrideStandard, '/servers')
    ).toStrictEqual(correctClassification);
  });

  test('should return the correct classification with placeholder path', () => {
    expect(
      classifier(demoStandard as OverrideStandard, '/servers/google')
    ).toStrictEqual(correctClassification);
  });

  test('should return the correct classification with placeholder path', () => {
    expect(
      classifier(demoStandard as OverrideStandard, '/servers/google/protocol')
    ).toStrictEqual(correctClassification);
  });

  test.each([
    ['/channels/user/parameters/userId', 'non-breaking', 'breaking', 'breaking'],
    ['/channels/user/parameters/userId/enum/0', 'non-breaking', 'breaking', 'breaking'],
    ['/channels/user/parameters/userId/default', 'breaking', 'breaking', 'breaking'],
    ['/channels/user/parameters/userId/location', 'breaking', 'breaking', 'breaking'],
    ['/channels/user/parameters/userId/description', 'non-breaking', 'non-breaking', 'non-breaking'],
    ['/channels/user/parameters/userId/examples/0', 'non-breaking', 'non-breaking', 'non-breaking'],
    ['/channels/user/messages/signedUp/correlationId/location', 'non-breaking', 'breaking', 'breaking'],
    ['/channels/user/messages/signedUp/correlationId/description', 'non-breaking', 'non-breaking', 'non-breaking'],
  ])('should classify changes to %s in a v3 document', (path, add, remove, edit) => {
    expect(
      classifier(standardV3 as OverrideStandard, path)
    ).toStrictEqual({ add, remove, edit });
  });
});
