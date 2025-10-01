export const formatDateToLong = (dateStr: string): string => {
    const parsedDate = new Date(dateStr);
  
    if (isNaN(parsedDate.getTime())) {
      return "Invalid Date";
    }
  
    return parsedDate.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };
  