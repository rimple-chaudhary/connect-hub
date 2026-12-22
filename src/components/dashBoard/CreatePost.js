import { UploadOutlined } from "@ant-design/icons";
import { Button, Input, Upload } from "antd";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { TOAST_MESSAGES } from "../../constants/Toastify";
import { uploadImages } from "../../lib/api";
import { selectCurrentUserEmail } from "../../redux/slice/AuthSlice";
import { postCreated } from "../../redux/slice/PostSlice";

const MAX_IMAGES = 8;

export default function CreatePost() {
  const dispatch = useDispatch();
  const email = useSelector(selectCurrentUserEmail);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [fileList, setFileList] = useState([]);
  const [isPosting, setIsPosting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!title.trim() || !description.trim()) {
      toast.error(TOAST_MESSAGES.postIncomplete);
      return;
    }

    setIsPosting(true);
    try {
      const images = fileList.length
        ? await uploadImages(fileList.map((file) => file.originFileObj))
        : [];
      dispatch(
        postCreated({ title: title.trim(), description: description.trim(), images, createdBy: email })
      );
      setTitle("");
      setDescription("");
      setFileList([]);
      toast.success(TOAST_MESSAGES.postCreated);
    } catch (error) {
      toast.error(`Could not upload the images: ${error.message}`);
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <form className="create-post" onSubmit={handleSubmit}>
      <Input
        aria-label="Title"
        placeholder="Title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <Input.TextArea
        aria-label="Description"
        placeholder="What would you like to share?"
        rows={3}
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
      <Upload
        accept="image/jpeg,image/png,image/gif,image/webp"
        listType="picture"
        multiple
        maxCount={MAX_IMAGES}
        fileList={fileList}
        // Keep files in the form. They are uploaded together when the post is published.
        beforeUpload={() => false}
        onChange={({ fileList: next }) => setFileList(next)}
      >
        <Button icon={<UploadOutlined />} disabled={fileList.length >= MAX_IMAGES}>
          Add images
        </Button>
      </Upload>
      <Button type="primary" htmlType="submit" size="large" loading={isPosting}>
        Post
      </Button>
    </form>
  );
}
