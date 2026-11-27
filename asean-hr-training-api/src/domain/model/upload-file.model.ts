export class UploadFileModel {
  public set({
    originalName,
    name,
    path,
    type,
    size,
  }: {
    originalName?: string;
    name: string;
    path?: string;
    type?: string;
    size?: number;
  }) {
    this.originalName = originalName;
    this.name = name;
    this.path = path;
    this.type = type;
    this.size = size;
  }

  originalName?: string;
  name: string;
  path?: string;
  type?: string;
  size?: number;
}
