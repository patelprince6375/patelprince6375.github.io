import { useCallback, useEffect, useState } from 'react';
import { fetchRepositories, type RepositoryResult } from '~/services/github';

export type RepositoryState = RepositoryResult | { status: 'loading' };

export function useRepositories(username: string) {
  const [state, setState] = useState<RepositoryState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    void fetchRepositories(username).then((result) => {
      if (active) setState(result);
    });
    return () => {
      active = false;
    };
  }, [username, attempt]);

  const retry = useCallback(() => {
    setState({ status: 'loading' });
    setAttempt((count) => count + 1);
  }, []);

  return { state, retry };
}
