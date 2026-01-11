interface DragDropOverlayProps {
  isVisible: boolean;
}

const DragDropOverlay: React.FC<DragDropOverlayProps> = ({ isVisible }) => {
  if (!isVisible) return null;

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
      <div className="text-blue-500 font-semibold text-lg bg-white/80 px-4 py-2 rounded-lg shadow-lg border border-blue-300">
        Drop node here
      </div>
    </div>
  );
};

export default DragDropOverlay;
