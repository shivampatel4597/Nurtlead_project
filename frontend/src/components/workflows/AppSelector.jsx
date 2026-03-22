import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChevronDown } from "lucide-react";

const AppSelector = ({ appsList, onSelect, selectedApp,isSelecting, setIsSelecting  }) => {
  const [search, setSearch] = useState("");
// console.log(selectedApp)

  const filtered = appsList.filter(app =>
    app.name.toLowerCase().includes(search.toLowerCase())
  );
  // console.log("appslist", appsList)

  return (
    <div>
      <label className="block text-sm font-medium mb-2">Choose App</label>

      {isSelecting ? (
        <div className="border rounded-md p-3">
          <Input
            placeholder="Search app..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="mb-3"
          />
          <ScrollArea className="h-[200px]">
            <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
              {filtered.map((app, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    onSelect(app);
                    setIsSelecting(false);
                    setSearch("");
                  }}
                  className="w-24 px-2 py-3 flex flex-col items-center justify-center border rounded-md cursor-pointer hover:border-blue-500"
                >
               
                  <img src={app.iconUrl} className="w-10 h-10"/>
                     <span className="text-sm mt-1 text-center mt-2 font-fam">{app.name}</span>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      ) : (
        <div
          className="flex items-center justify-between border rounded-md px-3 py-2 cursor-pointer hover:bg-muted"
          onClick={() => {setIsSelecting(true); onSelect(null)}}
        >
          
            
      <div className="flex items-center space-x-4">
                <img src={selectedApp?.iconUrl} className="w-6 h-6"/>
     <span className="text-md italic">{selectedApp.name || "Select App"}</span>

          </div>
       
          
    
          <ChevronDown className="w-4 h-4 opacity-70" />
        </div>
      )}
    </div>
  );
};

export default AppSelector;
