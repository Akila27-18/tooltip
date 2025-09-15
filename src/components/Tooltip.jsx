import React, { useId, useState } from "react";

/**
 * Tooltip
 *
 * Props:
 * - children: React node that the user hovers/focuses (trigger)
 * - content: string|node - the tooltip content
 * - placement: "top"|"right"|"bottom"|"left" (default "top")
 * - className: optional extra classnames for the tooltip box
 */
export default function Tooltip({
  children,
  content,
  placement = "top",
  className = "",
}) {
  const id = useId();
  const tooltipId = `tooltip-${id.replace(/[:.]/g, "")}`;
  const [visible, setVisible] = useState(false);

  const show = () => setVisible(true);
  const hide = () => setVisible(false);

  // position classes for tooltip container and arrow transform
  const positions = {
    top: {
      container: "bottom-full left-1/2 -translate-x-1/2 mb-2",
      arrow: "top-full left-1/2 -translate-x-1/2 rotate-45",
    },
    bottom: {
      container: "top-full left-1/2 -translate-x-1/2 mt-2",
      arrow: "bottom-full left-1/2 -translate-x-1/2 rotate-45",
    },
    left: {
      container: "right-full top-1/2 -translate-y-1/2 mr-2",
      arrow: "right-[-6px] top-1/2 -translate-y-1/2 rotate-45",
    },
    right: {
      container: "left-full top-1/2 -translate-y-1/2 ml-2",
      arrow: "left-[-6px] top-1/2 -translate-y-1/2 rotate-45",
    },
  };

  const pos = positions[placement] || positions.top;

  return (
    <span
      className="relative inline-block"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {/* Trigger: ensure keyboard focusable if children not focusable */}
      {React.isValidElement(children) ? (
        // If the child is an element, clone to add accessibility attributes
        React.cloneElement(children, {
          "aria-describedby": tooltipId,
          onFocus: (e) => {
            show();
            children.props.onFocus && children.props.onFocus(e);
          },
          onBlur: (e) => {
            hide();
            children.props.onBlur && children.props.onBlur(e);
          },
          onMouseEnter: (e) => {
            show();
            children.props.onMouseEnter && children.props.onMouseEnter(e);
          },
          onMouseLeave: (e) => {
            hide();
            children.props.onMouseLeave && children.props.onMouseLeave(e);
          },
        })
      ) : (
        // If plain text, wrap with a span so it's focusable
        <span
          tabIndex={0}
          aria-describedby={tooltipId}
          className="outline-none focus:ring-0"
        >
          {children}
        </span>
      )}

      {/* Tooltip box */}
      <div
        id={tooltipId}
        role="tooltip"
        aria-hidden={!visible}
        className={`
          pointer-events-none z-50 absolute ${pos.container}
          transition-all duration-150 ease-out transform
          ${visible ? "opacity-100 scale-100" : "opacity-0 scale-95"}
        `}
      >
        <div
          className={`
            relative bg-gray-800 text-white text-sm rounded-md px-3 py-1.5
            shadow-lg ${className}
            max-w-xs break-words
          `}
        >
          {content}
          {/* Arrow square rotated to look like triangle */}
          <span
            className={`
              w-3 h-3 bg-gray-800 absolute ${pos.arrow}
              translate-z-0
            `}
            aria-hidden="true"
          />
        </div>
      </div>
    </span>
  );
}
