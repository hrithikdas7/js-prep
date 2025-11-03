type PaginationProps = {
  currentPage: number;
  TotalPages: number;
  onhandlePageChange: (page: number) => void;
};

type actionType = "prev" | "next";

export const Pagination = ({
  currentPage,
  TotalPages,
  onhandlePageChange,
}: PaginationProps) => {
  const handleAction = (action: actionType) => {
    if (action === "prev") {
      if (currentPage !== 1) {
        onhandlePageChange(currentPage - 1);
      }
    } else if (action === "next") {
      if (currentPage !== TotalPages) {
        onhandlePageChange(currentPage + 1);
      }
    }
  };
  return (
    <>
      <button onClick={() => handleAction("prev")}>prev</button>
      {Array.from({ length: TotalPages }, (_, index) => (
        <button
          disabled={currentPage === index + 1}
          onClick={() => onhandlePageChange(index + 1)}
          key={index}
        >
          {index + 1}
        </button>
      ))}
      <button onClick={() => handleAction("next")}>next</button>
    </>
  );
};
