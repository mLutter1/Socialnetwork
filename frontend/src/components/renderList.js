import Link from "next/link";

const RenderList = ({ items, showMoreState, setShowMoreState, type }) => {
  return (
    <>
      <ul className="list-disc pl-5 marker:text-txtColor">
        {(showMoreState ? items : items.slice(0, 4)).map((item, index) => (
          <li key={index}>
            <Link
              href={`/${
                type === "event"
                  ? "events"
                  : type === "group"
                  ? "group"
                  : "profile"
              }/${item}`}
              className="font-medium hover:text-accent transition-colors"
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>
      {items.length > 4 && showMore(showMoreState, setShowMoreState)}
    </>
  );
};

const showMore = (state, setState) => {
  return (
    <button
      onClick={() => setState(!state)}
      className="mt-2 flex items-center text-sm font-medium text-accent hover:text-accentDark"
    >
      {state ? "Show Less" : "Show More"}
      <span className={`ml-1 transform ${state ? "rotate-180" : ""}`}>▼</span>
    </button>
  );
};

export default RenderList;
