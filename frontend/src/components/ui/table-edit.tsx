import { useRef, useCallback, useMemo, useState, useEffect } from "react";
import { Input, Typography, Button, Space, Table, type TableProps, type InputRef } from "antd";
import { type ColumnType } from "antd/es/table/interface";
import { Check, X, Pencil } from "lucide-react";

const { Text } = Typography;

export interface EditableColumn<T extends Record<string, unknown>> extends ColumnType<T> {
  editable?: boolean;
}

interface CellProps {
  value: unknown;
  dataIndex: string;
  isEditing: boolean;
  onChange: (dataIndex: string, value: unknown) => void;
  editable: boolean;
}

const Cell = ({ value, dataIndex, isEditing, onChange, editable }: CellProps) => {
  const inputRef = useRef<InputRef>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus({ cursor: "all" });
    }
  }, [isEditing]);

  if (isEditing && editable) {
    return (
      <Input
        ref={inputRef}
        value={value as string}
        onChange={(e) => onChange(dataIndex, e.target.value)}
        style={{ width: "100%" }}
      />
    );
  }

  return <Text>{String(value ?? "")}</Text>;
};

interface TableEditProps<T extends Record<string, unknown>> extends Omit<TableProps<T>, "columns" | "dataSource"> {
  dataSource: T[];
  columns: EditableColumn<T>[];
  onRowUpdate?: (record: T, index: number) => void;
  renderActions?: (record: T, index: number) => React.ReactNode;
}

export const TableEdit = <T extends Record<string, unknown>>({
  dataSource,
  columns,
  onRowUpdate,
  rowKey = "id",
  renderActions,
  ...restProps
}: TableEditProps<T>) => {
  const [editingRowId, setEditingRowId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Record<string, unknown>>({});

  const rowKeyField = rowKey as string;

  const startEdit = useCallback(
    (record: T) => {
      setEditingRowId(record[rowKeyField] as string);
      setEditData(record);
    },
    [rowKeyField]
  );

  const cancelEdit = useCallback(() => {
    setEditingRowId(null);
    setEditData({});
  }, []);

  const saveEdit = useCallback(() => {
    const idx = dataSource.findIndex(
      (d) => (d[rowKeyField] as string) === (editData[rowKeyField] as string)
    );
    if (idx >= 0) {
      onRowUpdate?.({ ...dataSource[idx], ...editData } as T, idx);
    }
    setEditingRowId(null);
    setEditData({});
  }, [editData, dataSource, onRowUpdate, rowKeyField]);

  const handleCellChange = useCallback((dataIndex: string, value: unknown) => {
    setEditData((prev) => ({ ...prev, [dataIndex]: value }));
  }, []);

  const tableColumns: TableProps<T>["columns"] = useMemo(() => {
    const cols: TableProps<T>["columns"] = [];

    for (const col of columns) {
      if (col.key === "actions") continue;

      const dataIndex = col.dataIndex as string;

      cols.push({
        title: col.title,
        key: col.key,
        dataIndex,
        render: (_: unknown, record: T) => {
          const isRowEditing = (record[rowKeyField] as string) === editingRowId;
          const displayData = isRowEditing ? editData : record;
          const editable = col.editable ?? true;

          if (col.render && !isRowEditing) {
            return col.render(record[dataIndex], record, 0);
          }

          return (
            <Cell
              value={displayData[dataIndex] ?? record[dataIndex]}
              dataIndex={dataIndex}
              isEditing={isRowEditing}
              onChange={handleCellChange}
              editable={editable}
            />
          );
        },
      });
    }

    const showActions = columns.some((c) => c.key === "actions");
    if (showActions) {
      cols.push({
        title: "Actions",
        key: "actions",
        width: 150,
        fixed: "right" as const,
        render: (_: unknown, record: T) => {
          const rowId = record[rowKeyField] as string;
          const isEditing = rowId === editingRowId;

          if (isEditing) {
            return (
              <Space size={4}>
                <Button
                  type="primary"
                  icon={<Check size={14} />}
                  onClick={saveEdit}
                />
                <Button icon={<X size={14} />} onClick={cancelEdit} />
              </Space>
            );
          } else {
            return (
              <Space size={4}>
                <Button
                  type="text"
                  icon={<Pencil size={16} />}
                  onClick={() => startEdit(record)}
                />
                {renderActions?.(record, 0)}
              </Space>
            );
          }
        },
      });
    }

    return cols;
  },
    [
      columns,
      editData,
      editingRowId,
      handleCellChange,
      rowKeyField,
      cancelEdit,
      saveEdit,
      startEdit,
      renderActions,
    ]
  );

  return (
    <Table<T>
      columns={tableColumns}
      dataSource={dataSource}
      rowKey={rowKeyField as string & keyof T}
      {...restProps}
    />
  );
};

export default TableEdit;
