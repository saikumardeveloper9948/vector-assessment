// useNodeData.js
// Custom hook for managing node form data and syncing with store

import { useState, useEffect } from 'react';
import { useStore } from '../store';

/**
 * Custom hook to manage node data and sync with global store
 * @param {string} nodeId - The node's unique ID
 * @param {object} initialData - Initial data for the node
 * @returns {array} [data, updateField] - Current data and update function
 */
export const useNodeData = (nodeId, initialData = {}) => {
  const [localData, setLocalData] = useState(initialData);
  const updateNodeField = useStore((state) => state.updateNodeField);

  // Sync with store when local data changes
  useEffect(() => {
    Object.keys(localData).forEach((key) => {
      if (localData[key] !== undefined) {
        updateNodeField(nodeId, key, localData[key]);
      }
    });
  }, [localData, nodeId, updateNodeField]);

  const updateField = (fieldName, fieldValue) => {
    setLocalData((prev) => ({
      ...prev,
      [fieldName]: fieldValue,
    }));
  };

  return [localData, updateField];
};
