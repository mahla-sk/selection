import styles from "./select.module.css";
import { useEffect, useState } from "react";
import { useRef } from "react";

type selectProps = {
  options: selectoption[];
} & (SingleSelectProps | MultipleSelectProps);

export type selectoption = {
  label: string;
  value: string | number;
};
type MultipleSelectProps = {
  multiple: true;
  value: selectoption[];
  onChange: (value: selectoption[] | undefined) => void;
};
type SingleSelectProps = {
  multiple?: false;
  value?: selectoption;
  onChange: (value: selectoption | undefined) => void;
};

export function Select({ multiple, value, onChange, options }: selectProps) {
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  function clearOptions() {
    multiple ? onChange([]) : onChange?.(undefined);
  }
  function selectOption(option: selectoption) {
    if (multiple) {
      if (value?.includes(option)) {
        onChange(value.filter((o) => o !== option));
      } else {
        onChange([...(value || []), option]);
      }
    } else {
      if (option !== value) {
        onChange(option);
      }
      onChange(option);
      setOpen(false);
    }
  }
  function isOptionSelected(option: selectoption) {
    return multiple ? value?.includes(option) : option === value;
  }
  useEffect(() => {
    if (open) setHighlight(0);
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target != containerRef.current) return;
      switch (e.code) {
        case "Enter":
        case "Space":
          setOpen((prev) => !prev);
          if (open) {
            selectOption(options[highlight]);
          }
          break;
        case "ArrowUp":
        case "ArrowDown": {
          if (!open) {
            setOpen(true);
            break;
          }
          const newVal = highlight + (e.code === "ArrowDown" ? 1 : -1);
          if (newVal >= 0 && newVal < options.length) {
            setHighlight(newVal);
          }
          break;
        }
        case "Escape":
          setOpen(false);
          break;
      }
    };
    containerRef.current?.addEventListener("keydown", handler);
    return () => {
      containerRef.current?.removeEventListener("keydown", handler);
    };
  }, [open, highlight, options]);
  return (
    <div
      ref={containerRef}
      className={styles.container}
      tabIndex={0}
      onClick={() => setOpen((prev) => !prev)}
      onBlur={() => setOpen(false)}
    >
      <span className={styles.value}>
        {multiple
          ? value.map((v) => (
              <button
                key={v.value}
                onClick={(e) => {
                  e.stopPropagation();
                  selectOption(v);
                }}
                className={styles["option-badge"]}
              >
                {v.label}
                <span className={styles["remove-btn"]}>&times;</span>
              </button>
            ))
          : value?.label}
      </span>
      <button
        className={styles["clear-btn"]}
        onClick={(e) => {
          e.stopPropagation();
          clearOptions();
        }}
      >
        x
      </button>
      <div className={styles.divider}></div>
      <div className={styles.caret}></div>
      <ul className={`${styles.options} ${open ? styles.show : ""}`}>
        {options.map((option, i) => (
          <li
            key={option.label}
            className={`${styles.option} ${
              isOptionSelected(option) ? styles.selected : ""
            }  ${i === highlight ? styles.highlighted : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              selectOption(option);
            }}
            onMouseEnter={() => setHighlight(i)}
          >
            {option.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
