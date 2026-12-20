"use client";

import { startTransition, type FormEvent } from "react";

/**
 * React resets a form after an `action` submit, which wipes what was typed when the
 * server returns a validation error. Submitting through onSubmit keeps the values.
 */
export function submitWithoutReset(dispatch: (fd: FormData) => void) {
  return (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(() => dispatch(fd));
  };
}
