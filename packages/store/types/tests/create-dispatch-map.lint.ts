/// <reference types="@types/jest" />

import { createDispatchMap } from '@ngxs/store';

describe('[TEST]: createDispatchMap', () => {
  it('should error on invalid use cases', () => {
    class ActionWithoutType {
      constructor(readonly event: MessageEvent) {}
    }

    createDispatchMap(); // $ExpectError

    createDispatchMap({
      action: ActionWithoutType // $ExpectError
    });

    createDispatchMap({
      action: { // $ExpectError
        type: 'Plain Object'
      }
    });
  });

  it('should infer correct return types', () => {
    class ValidAction {
      static readonly type = 'Valid Action';

      constructor(readonly name: string) {}
    }

    class ValidActionWithMultipleParameters {
      static readonly type = 'Valid Action';

      constructor(readonly name_1: string, readonly name_2: number) {}
    }

    createDispatchMap({ action: ValidAction }); // $ExpectType { readonly action: (name: string) => AsyncReturnType<void>; }
    createDispatchMap({ action: ValidAction, action_2: ValidActionWithMultipleParameters }); // $ExpectType { readonly action: (name: string) => AsyncReturnType<void>; readonly action_2: (name_1: string, name_2: number) => AsyncReturnType<void>; }

    const actions = createDispatchMap({ foo: ValidAction });
    actions.foo('name'); // $ExpectType AsyncReturnType<void>

    // AsyncReturnType extends Observable, so subscribe still type-checks.
    actions.foo('name').subscribe();
  });
});
