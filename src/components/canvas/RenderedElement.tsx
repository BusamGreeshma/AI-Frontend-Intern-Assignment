import React, { useState } from 'react';
import { TemplateElement, Viewport } from '../../types/template';
import { resolveElementProperties } from '../../engine/responsive';
import { useEditorStore } from '../../store/editor-store';
import { Sparkles, MousePointer, Type, Square } from 'lucide-react';

interface RenderedElementProps {
  element: TemplateElement;
  activeViewport: Viewport;
}

export const RenderedElement: React.FC<RenderedElementProps> = ({ element, activeViewport }) => {
  const { selectedIds, selectElement, template } = useEditorStore();
  const [isHovered, setIsHovered] = useState(false);

  const isSelected = selectedIds.includes(element.id);
  const resolved = resolveElementProperties(element, activeViewport);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const isAdditive = e.shiftKey || e.ctrlKey || e.metaKey;
    selectElement(element.id, isAdditive);
  };

  // Convert resolved editable properties into inline CSS style object
  const inlineStyles: React.CSSProperties = {
    fontSize: resolved.fontSize ? `${resolved.fontSize}px` : undefined,
    fontWeight: resolved.fontWeight,
    lineHeight: resolved.lineHeight,
    color: resolved.color,
    backgroundColor: resolved.backgroundColor,
    borderColor: resolved.borderColor,
    borderWidth: resolved.borderWidth ? `${resolved.borderWidth}px` : undefined,
    borderStyle: resolved.borderWidth ? 'solid' : undefined,
    borderRadius: resolved.borderRadius !== undefined ? `${resolved.borderRadius}px` : undefined,
    opacity: resolved.opacity,
    boxShadow: resolved.boxShadow,
    width: resolved.width,
    height: resolved.height,
    padding: resolved.padding,
    margin: resolved.margin,
    textAlign: resolved.alignment,
    order: resolved.layoutOrder,
    transition: 'all 0.15s ease-in-out',
    position: 'relative'
  };

  // Render children recursive nodes if container/section
  const childElements = (element.children || [])
    .map((childId) => template.elements[childId])
    .filter(Boolean);

  // Selection outline styling
  const outlineClass = isSelected
    ? 'ring-2 ring-blue-600 ring-offset-2 ring-offset-white z-10'
    : isHovered
    ? 'ring-1 ring-blue-400 ring-dashed ring-offset-1 z-5'
    : '';

  // Render semantic markup depending on element.type
  switch (element.type) {
    case 'nav':
      return (
        <nav
          onClick={handleClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={inlineStyles}
          className={`flex items-center justify-between cursor-pointer ${outlineClass}`}
        >
          {isSelected && (
            <span className="absolute -top-3 left-2 bg-blue-600 text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded shadow-sm z-30 pointer-events-none">
              #{element.id}
            </span>
          )}
          {childElements.length > 0 ? (
            childElements.map((child) => (
              <RenderedElement key={child.id} element={child} activeViewport={activeViewport} />
            ))
          ) : (
            <span>{resolved.text}</span>
          )}
        </nav>
      );

    case 'heading':
      return (
        <h2
          onClick={handleClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={inlineStyles}
          className={`cursor-pointer ${outlineClass}`}
        >
          {isSelected && (
            <span className="absolute -top-3 left-2 bg-blue-600 text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded shadow-sm z-30 pointer-events-none">
              #{element.id}
            </span>
          )}
          {resolved.text}
        </h2>
      );

    case 'paragraph':
      return (
        <p
          onClick={handleClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={inlineStyles}
          className={`cursor-pointer ${outlineClass}`}
        >
          {isSelected && (
            <span className="absolute -top-3 left-2 bg-blue-600 text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded shadow-sm z-30 pointer-events-none">
              #{element.id}
            </span>
          )}
          {resolved.text}
        </p>
      );

    case 'button':
      return (
        <button
          onClick={handleClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={inlineStyles}
          className={`cursor-pointer inline-flex items-center justify-center font-medium ${outlineClass}`}
        >
          {isSelected && (
            <span className="absolute -top-3 left-2 bg-blue-600 text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded shadow-sm z-30 pointer-events-none">
              #{element.id}
            </span>
          )}
          {resolved.text}
        </button>
      );

    case 'badge':
      return (
        <span
          onClick={handleClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={inlineStyles}
          className={`cursor-pointer inline-block ${outlineClass}`}
        >
          {isSelected && (
            <span className="absolute -top-3 left-2 bg-blue-600 text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded shadow-sm z-30 pointer-events-none">
              #{element.id}
            </span>
          )}
          {resolved.text}
        </span>
      );

    case 'card':
      return (
        <div
          onClick={handleClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={inlineStyles}
          className={`cursor-pointer shadow-subtle hover:shadow-panel transition-all ${outlineClass}`}
        >
          {isSelected && (
            <span className="absolute -top-3 left-2 bg-blue-600 text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded shadow-sm z-30 pointer-events-none">
              #{element.id}
            </span>
          )}
          {resolved.text?.split('\n').map((line, idx) =>
            idx === 0 ? (
              <h3 key={idx} className="font-semibold text-app-text text-base mb-2">
                {line}
              </h3>
            ) : (
              <p key={idx} className="text-xs text-app-muted leading-relaxed">
                {line}
              </p>
            )
          )}
        </div>
      );

    case 'footer':
      return (
        <footer
          onClick={handleClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={inlineStyles}
          className={`cursor-pointer ${outlineClass}`}
        >
          {isSelected && (
            <span className="absolute -top-3 left-2 bg-blue-600 text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded shadow-sm z-30 pointer-events-none">
              #{element.id}
            </span>
          )}
          {childElements.map((child) => (
            <RenderedElement key={child.id} element={child} activeViewport={activeViewport} />
          ))}
        </footer>
      );

    case 'container':
    default:
      return (
        <section
          onClick={handleClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={inlineStyles}
          className={`cursor-pointer relative ${outlineClass}`}
        >
          {isSelected && (
            <span className="absolute -top-3 left-2 bg-blue-600 text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded shadow-sm z-30 pointer-events-none">
              #{element.id}
            </span>
          )}
          {/* Custom section flex layout rendering */}
          {element.id === 'hero-section' ? (
            <div className="flex flex-col items-center max-w-4xl mx-auto text-center">
              {childElements.map((child) => (
                <RenderedElement key={child.id} element={child} activeViewport={activeViewport} />
              ))}
            </div>
          ) : element.id === 'features-section' ? (
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-10">
                {childElements.slice(0, 2).map((child) => (
                  <RenderedElement key={child.id} element={child} activeViewport={activeViewport} />
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {childElements.slice(2).map((child) => (
                  <RenderedElement key={child.id} element={child} activeViewport={activeViewport} />
                ))}
              </div>
            </div>
          ) : element.id === 'cta-banner' ? (
            <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
              {childElements.map((child) => (
                <RenderedElement key={child.id} element={child} activeViewport={activeViewport} />
              ))}
            </div>
          ) : (
            childElements.map((child) => (
              <RenderedElement key={child.id} element={child} activeViewport={activeViewport} />
            ))
          )}
        </section>
      );
  }
};
