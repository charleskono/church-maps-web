import { Minus, Square, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

interface ModalWindowProps {
  modal: any;
  index: number;
  onClose: () => void;
  onMinimize: () => void;
  onUpdate: (updates: any) => void;
  onSetFocus: () => void;
  children: React.ReactNode;
}

export const ModalWindow = ({
  modal,
  onClose,
  onMinimize,
  onUpdate,
  onSetFocus,
  children,
}: ModalWindowProps) => {
  const [isMaximized, setIsMaximized] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState("");
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [resizeStart, setResizeStart] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });
  const [tempPosition, setTempPosition] = useState(modal.position);
  const [tempSize, setTempSize] = useState(modal.size);
  const modalRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isMaximized) return;
    onSetFocus();
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - modal.position.x,
      y: e.clientY - modal.position.y,
    });
  };

  const handleResizeStart = (direction: string) => (e: React.MouseEvent) => {
    if (isMaximized) return;
    e.stopPropagation();
    setIsResizing(direction);
    setResizeStart({
      x: e.clientX,
      y: e.clientY,
      width: modal.size.width,
      height: modal.size.height,
    });
    onSetFocus();
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }

      animationRef.current = requestAnimationFrame(() => {
        if (isDragging && !isMaximized) {
          const newX = e.clientX - dragOffset.x;
          const newY = e.clientY - dragOffset.y;
          const maxX = window.innerWidth - tempSize.width;
          const maxY = window.innerHeight - tempSize.height;

          const position = {
            x: Math.max(0, Math.min(maxX, newX)),
            y: Math.max(0, Math.min(maxY, newY)),
          };

          setTempPosition(position);
        }

        if (isResizing && !isMaximized) {
          let newWidth = tempSize.width;
          let newHeight = tempSize.height;
          let newX = tempPosition.x;
          let newY = tempPosition.y;

          const deltaX = e.clientX - resizeStart.x;
          const deltaY = e.clientY - resizeStart.y;

          if (isResizing.includes("e")) {
            newWidth = Math.max(400, resizeStart.width + deltaX);
          }
          if (isResizing.includes("w")) {
            newWidth = Math.max(400, resizeStart.width - deltaX);
            if (newWidth >= 400) {
              newX = modal.position.x - (newWidth - resizeStart.width);
            }
          }
          if (isResizing.includes("s")) {
            newHeight = Math.max(300, resizeStart.height + deltaY);
          }
          if (isResizing.includes("n")) {
            newHeight = Math.max(300, resizeStart.height - deltaY);
            if (newHeight >= 300) {
              newY = modal.position.y - (newHeight - resizeStart.height);
            }
          }

          setTempSize({ width: newWidth, height: newHeight });
          setTempPosition({ x: newX, y: newY });
        }
      });
    };

    const handleMouseUp = () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }

      if (isDragging || isResizing) {
        onUpdate({
          position: tempPosition,
          size: tempSize,
        });
      }

      setIsDragging(false);
      setIsResizing("");
    };

    if (isDragging || isResizing) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [
    isDragging,
    isResizing,
    dragOffset,
    resizeStart,
    isMaximized,
    tempSize,
    tempPosition,
  ]);

  useEffect(() => {
    setTempPosition(modal.position);
    setTempSize(modal.size);
  }, [modal.position, modal.size]);

  const handleMaximize = () => {
    if (isMaximized) {
      const width = Math.min(1200, window.innerWidth * 0.8);
      const height = Math.min(800, window.innerHeight * 0.8);
      onUpdate({
        size: { width, height },
        position: {
          x: (window.innerWidth - width) / 2,
          y: (window.innerHeight - height) / 2,
        },
      });
      setIsMaximized(false);
    } else {
      onUpdate({
        position: { x: 0, y: 0 },
        size: { width: window.innerWidth, height: window.innerHeight },
      });
      setIsMaximized(true);
    }
  };

  if (modal.isMinimized) return null;

  const modalStyle = isMaximized
    ? { left: 0, top: 0, width: "100vw", height: "100vh" }
    : {
        left: isDragging || isResizing ? tempPosition.x : modal.position.x,
        top: isDragging || isResizing ? tempPosition.y : modal.position.y,
        width: isDragging || isResizing ? tempSize.width : modal.size.width,
        height: isDragging || isResizing ? tempSize.height : modal.size.height,
      };

  const zIndex = 1000 + (modal.isFocused ? 1 : 0);

  return createPortal(
    <div className="fixed inset-0 pointer-events-none" style={{ zIndex }}>
      <div
        ref={modalRef}
        className="absolute bg-white rounded-lg shadow-2xl border border-gray-300 overflow-hidden pointer-events-auto"
        style={modalStyle}
        onMouseDown={(e) => {
          e.stopPropagation();
          onSetFocus();
        }}
      >
        <div
          className={`flex items-center justify-between h-10 bg-gray-100 border-b border-gray-300 px-4 select-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          onMouseDown={handleMouseDown}
          onDoubleClick={handleMaximize}
        >
          <div className="w-16" />
          <div className="flex-1 text-center">
            <span className="text-sm font-medium text-gray-700 truncate">
              {modal.title}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onMinimize}
              className="w-4 h-4 rounded-full bg-yellow-400 hover:bg-yellow-500 transition-colors flex items-center justify-center"
            >
              <Minus className="w-2.5 h-2.5 text-yellow-900" />
            </button>
            <button
              onClick={handleMaximize}
              className="w-4 h-4 rounded-full bg-green-400 hover:bg-green-500 transition-colors flex items-center justify-center"
            >
              <Square className="w-2.5 h-2.5 text-green-900" />
            </button>
            <button
              onClick={onClose}
              className="w-4 h-4 rounded-full bg-red-400 hover:bg-red-500 transition-colors flex items-center justify-center"
            >
              <X className="w-2.5 h-2.5 text-red-900" />
            </button>
          </div>
        </div>
        <div
          className="flex-1 overflow-hidden relative"
          style={{ height: "calc(100% - 40px)" }}
        >
          <div className="w-full h-full overflow-auto">{children}</div>
          {!isMaximized && (
            <>
              <div
                className="absolute top-0 left-0 w-2 h-2 cursor-nw-resize"
                onMouseDown={handleResizeStart("nw")}
              />
              <div
                className="absolute top-0 right-0 w-2 h-2 cursor-ne-resize"
                onMouseDown={handleResizeStart("ne")}
              />
              <div
                className="absolute bottom-0 left-0 w-2 h-2 cursor-sw-resize"
                onMouseDown={handleResizeStart("sw")}
              />
              <div
                className="absolute bottom-0 right-0 w-2 h-2 cursor-se-resize"
                onMouseDown={handleResizeStart("se")}
              />
              <div
                className="absolute top-0 left-2 right-2 h-1 cursor-n-resize"
                onMouseDown={handleResizeStart("n")}
              />
              <div
                className="absolute bottom-0 left-2 right-2 h-1 cursor-s-resize"
                onMouseDown={handleResizeStart("s")}
              />
              <div
                className="absolute left-0 top-2 bottom-2 w-1 cursor-w-resize"
                onMouseDown={handleResizeStart("w")}
              />
              <div
                className="absolute right-0 top-2 bottom-2 w-1 cursor-e-resize"
                onMouseDown={handleResizeStart("e")}
              />
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
