import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type SearchFilterProps = {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  categoryFilter: string;
  setCategoryFilter: (val: string) => void;
  sortBy: string;
  setSortBy: (val: string) => void;
  categories: { id: string; name: string; icon: string }[];
};

export function SearchFilter({
  searchQuery,
  setSearchQuery,
  categoryFilter,
  setCategoryFilter,
  sortBy,
  setSortBy,
  categories
}: SearchFilterProps) {
  return (
    <div className="flex flex-col gap-6 mb-10 w-full max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-grow">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search our menu..."
            className="pl-12 h-14 rounded-full border-2 bg-background shadow-sm text-lg focus-visible:ring-primary focus-visible:border-primary"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Sort */}
        <div className="w-full md:w-48 shrink-0">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="h-14 rounded-full border-2 font-medium bg-background">
              <SelectValue placeholder="Sort By" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popular">Most Popular</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="name">Name (A-Z)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Categories */}
      <div className="flex justify-center overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0">
        <ToggleGroup 
          type="single" 
          value={categoryFilter} 
          onValueChange={(val) => {
            if (val) setCategoryFilter(val);
          }}
          className="justify-start md:justify-center gap-2"
        >
          <ToggleGroupItem 
            value="all" 
            className="rounded-full px-6 h-12 data-[state=on]:bg-primary data-[state=on]:text-white font-bold bg-muted/50 hover:bg-muted"
          >
            All Swirls
          </ToggleGroupItem>
          {categories.map((cat) => (
            <ToggleGroupItem 
              key={cat.id} 
              value={cat.id} 
              className="rounded-full px-6 h-12 data-[state=on]:bg-primary data-[state=on]:text-white font-bold bg-muted/50 hover:bg-muted whitespace-nowrap"
            >
              <span className="mr-2 text-lg">{cat.icon}</span> {cat.name}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
    </div>
  );
}
