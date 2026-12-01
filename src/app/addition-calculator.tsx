'use client';

import { useState, type FormEvent } from 'react';
import { OperationSelector, type Operation } from './operation-selector';

function formatNumber(value: number): string {
  return value.toLocaleString(undefined, { maximumSignificantDigits: 12 });
}

export default function AdditionCalculator() {
  const [firstOperand, setFirstOperand] = useState('');
  const [secondOperand, setSecondOperand] = useState('');
  const [operation, setOperation] = useState<Operation>('addition');
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleOperandChange(operand: 'first' | 'second', value: string) {
    (operand === 'first' ? setFirstOperand : setSecondOperand)(value);
    setResult(null);
    setError(null);
  }

  function handleOperationChange(nextOperation: Operation) {
    setOperation(nextOperation);
    setResult(null);
    setError(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (firstOperand.trim() === '' || secondOperand.trim() === '') {
      setError('Enter both numbers to calculate a result.');
      setResult(null);
      return;
    }

    const firstValue = Number(firstOperand);
    const secondValue = Number(secondOperand);

    if (!Number.isFinite(firstValue) || !Number.isFinite(secondValue)) {
      setError('Enter two valid, finite numbers.');
      setResult(null);
      return;
    }

    const calculatedResult =
      operation === 'addition' ? firstValue + secondValue : firstValue - secondValue;

    if (!Number.isFinite(calculatedResult)) {
      setError('That result is too large to calculate.');
      setResult(null);
      return;
    }

    setError(null);
    setResult(calculatedResult);
  }

  const operator = operation === 'addition' ? '+' : '−';

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12 sm:px-6">
      <section className="border-border bg-card text-card-foreground w-full max-w-xl rounded-[var(--radius-container)] border p-6 shadow-sm motion-safe:animate-[fade-up_240ms_ease-out_both] sm:p-8">
        <div className="mb-8">
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance">
            Add or subtract two numbers
          </h1>
          <p className="text-muted-foreground mt-2 text-base text-pretty">
            Choose an operation and enter two numbers to see the result.
          </p>
        </div>

        <form className="space-y-6" noValidate onSubmit={handleSubmit}>
          <p className="sr-only" id="operand-hint">
            Decimals and negative numbers are supported.
          </p>
          <OperationSelector onChange={handleOperationChange} value={operation} />
          <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-3 sm:gap-4">
            <div className="min-w-0 space-y-2">
              <label className="block text-base font-medium" htmlFor="first-operand">
                First number
              </label>
              <input
                aria-describedby="operand-hint"
                autoComplete="off"
                className="rounded-control border-border bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-ring min-h-12 w-full min-w-0 border px-3 text-base transition-colors focus-visible:ring-2 focus-visible:outline-none"
                id="first-operand"
                inputMode="decimal"
                onChange={(event) => handleOperandChange('first', event.currentTarget.value)}
                required
                step="any"
                type="number"
                value={firstOperand}
              />
            </div>
            <span aria-hidden="true" className="font-heading text-muted-foreground pb-3 text-2xl">
              {operator}
            </span>
            <div className="min-w-0 space-y-2">
              <label className="block text-base font-medium" htmlFor="second-operand">
                Second number
              </label>
              <input
                aria-describedby="operand-hint"
                autoComplete="off"
                className="rounded-control border-border bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-ring min-h-12 w-full min-w-0 border px-3 text-base transition-colors focus-visible:ring-2 focus-visible:outline-none"
                id="second-operand"
                inputMode="decimal"
                onChange={(event) => handleOperandChange('second', event.currentTarget.value)}
                required
                step="any"
                type="number"
                value={secondOperand}
              />
            </div>
          </div>

          <button
            className="rounded-control bg-primary text-primary-foreground focus-visible:ring-ring focus-visible:ring-offset-card min-h-12 w-full px-5 text-base font-semibold transition-transform hover:brightness-110 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none active:scale-[0.98]"
            type="submit"
          >
            Calculate result
          </button>

          {error ? (
            <p className="text-destructive text-base" role="alert">
              {error}
            </p>
          ) : null}

          {result !== null ? (
            <div aria-live="polite" className="rounded-control bg-muted p-4" role="status">
              <p className="text-muted-foreground text-base font-medium">Result</p>
              <p className="font-heading text-foreground mt-1 text-3xl font-semibold tracking-tight break-words">
                {formatNumber(result)}
              </p>
              <p className="text-muted-foreground mt-2 text-base break-words">
                {formatNumber(Number(firstOperand))} {operator}{' '}
                {formatNumber(Number(secondOperand))} = {formatNumber(result)}
              </p>
            </div>
          ) : null}
        </form>
      </section>
    </main>
  );
}
