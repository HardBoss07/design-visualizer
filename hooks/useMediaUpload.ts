'use client';

import {
  type ChangeEvent,
  type DragEvent,
  type RefObject,
  useCallback,
  useRef,
  useState,
} from 'react';

/**
 * State and event handlers for client-side reference image upload and drag-and-drop.
 */
export interface MediaUploadController {
  /** Ref pointing to the hidden file input element. */
  inputRef: RefObject<HTMLInputElement | null>;
  /** Whether a file is currently dragged over the drop target. */
  dragging: boolean;
  /** Filename of the most recently uploaded image, if any. */
  uploadName: string;
  /** Opens the native file picker dialog. */
  openFilePicker: () => void;
  /** Handles dragover events on the media frame. */
  handleDragOver: (event: DragEvent<HTMLElement>) => void;
  /** Clears dragging highlight on dragleave. */
  handleDragLeave: () => void;
  /** Reads the dropped image file into a browser data URL. */
  handleDrop: (event: DragEvent<HTMLElement>) => void;
  /** Reads the selected image file from the file input. */
  handleFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

/**
 * Reads local image uploads entirely in the browser via `FileReader` without server uploads.
 * @param onSelectSample Callback invoked with the resulting data URL.
 * @returns Controller state and drag/drop/input handlers.
 */
export function useMediaUpload(onSelectSample: (url: string) => void): MediaUploadController {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [uploadName, setUploadName] = useState('');

  const readImageFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setUploadName(file.name);
          onSelectSample(reader.result);
        }
      };
      reader.readAsDataURL(file);
    },
    [onSelectSample],
  );

  const openFilePicker = useCallback(() => {
    inputRef.current?.click();
  }, []);

  const handleDragOver = useCallback((event: DragEvent<HTMLElement>) => {
    event.preventDefault();
    setDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setDragging(false);
  }, []);

  const handleDrop = useCallback(
    (event: DragEvent<HTMLElement>) => {
      event.preventDefault();
      setDragging(false);
      const file = event.dataTransfer.files[0];
      if (file) readImageFile(file);
    },
    [readImageFile],
  );

  const handleFileChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) readImageFile(file);
    },
    [readImageFile],
  );

  return {
    inputRef,
    dragging,
    uploadName,
    openFilePicker,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleFileChange,
  };
}
