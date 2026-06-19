import { useCallback, useMemo, useState } from "react";
import { Button, Flex, message, Space, Typography, Upload } from "antd";
import type { TableProps, UploadProps } from "antd";
import { ArrowDownToLine, ArrowUpFromLine } from "lucide-react";
import TableEdit from "@/components/ui/table-edit";
import type { UserType } from "@/entities/user/types";
import { apiUploadFile, apiDownloadTemplate, apiExportFile } from "@/entities/user/apis";

const { Title } = Typography;

export const UserPage = () => {
  const [data, setData] = useState<UserType[]>([]);
  const [loading, setLoading] = useState(false);

  const columns: TableProps<UserType>["columns"] = useMemo(() => [
    { title: "Employee ID", dataIndex: "id", key: "id", editable: false },
    { title: "Employee Name", dataIndex: "name", key: "name", editable: true },
    { title: "Email", dataIndex: "email", key: "email", editable: true },
    { title: "Position", dataIndex: "position", key: "position", editable: true },
    { title: "Actions", key: "actions" }
  ], []);

  const uploadProps: UploadProps = useMemo(() => ({
    name: "file",
    multiple: false,
    showUploadList: false,
    customRequest: async (options) => {
      const { file, onSuccess } = options;
      const f = file as File;
      setLoading(true);
      try {
        const result = await apiUploadFile(f);
        setData(result);
        message.success(`uploaded ${f.name} successfully.`);
        if (onSuccess) onSuccess(result);
      } catch {
        message.error(`failed to upload ${f.name}.`);
      } finally {
        setLoading(false);
      }
    },
  }), []);

  const handleDownloadTemplate = useCallback(async () => {
    try {
      const blob = await apiDownloadTemplate();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "export_data.xlsx");
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);
      message.success("File downloaded successfully.");
    } catch {
      message.error("Failed to download the file.");
    }
  }, []);

  const handleExportFile = useCallback(async (data: UserType[]) => {
    try {
      const blob = await apiExportFile(data);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "export_data.xlsx");
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);
      message.success("File exported successfully.");
    } catch {
      message.error("Failed to export the file.");
    }
  }, []);

  const handleRowUpdate = useCallback((record: UserType) => {
    setData((prev) => prev.map((r) => (r.id === record.id ? record : r)));
    message.success("Row updated.");
  }, []);

  return (
    <Flex vertical gap={16}>
      <Flex justify="space-between" align="center">
        <Title level={4} style={{ margin: 0 }} children="Data Management" />
        <Space>
          <Button icon={<ArrowDownToLine size={16} />} onClick={handleDownloadTemplate} children="Download Template" />
          {data.length === 0 ? (
            <Upload {...uploadProps}>
              <Button icon={<ArrowUpFromLine size={16} />} type="primary" loading={loading} children="Upload File" />
            </Upload>
          ) : (
            <Button icon={<ArrowDownToLine size={16} />} onClick={() => handleExportFile(data)} type="primary" loading={loading} children="Export File" />
          )}
        </Space>
      </Flex>

      <TableEdit
        columns={columns}
        dataSource={data}
        loading={loading}
        rowKey="id"
        bordered
        pagination={{ pageSize: 5 }}
        onRowUpdate={handleRowUpdate}
      />
    </Flex>
  );
};
