import { SearchIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const SearchInput = () => {
  return (
    <form
      action="/products"
      method="get"
      role="search"
      className="flex w-full max-w-full items-center gap-2 rounded-lg border border-input bg-card px-3 py-1.5 shadow-sm"
    >
      <input
        type="search"
        name="search"
        aria-label="Search sample products"
        placeholder="Search products..."
        className="min-w-0 flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
      />
      <Button
        type="submit"
        variant="ghost"
        colorScheme="neutral"
        size="sm"
        iconOnly
        aria-label="Search products"
        className="size-8 min-h-8 shrink-0 p-0"
      >
        <SearchIcon aria-hidden="true" className="size-4" />
      </Button>
    </form>
  );
};
