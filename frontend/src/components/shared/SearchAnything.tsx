import { SearchIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const SearchInput = () => {
  return (
    <form
      action="/products"
      method="get"
      role="search"
      className="flex w-full max-w-full items-center gap-2 rounded-lg bg-card px-3 py-1.5"
    >
      <input
        type="search"
        name="search"
        aria-label="Search sample products"
        placeholder="Search for anything"
        className="min-w-10 flex-1 bg-transparent text-sm text-foreground placeholder:text-muted outline-none"
      />
      <Button
        type="submit"
        variant="ghost"
        colorScheme="neutral"
        size="sm"
        iconOnly
        aria-label="Search products"
        className="size-8 text-muted min-h-8 shrink-0 p-0"
      >
        <SearchIcon aria-hidden="true" className="size-6" />
      </Button>
    </form>
  );
};
