import { Button, Flex, Form, Modal } from "antd";
import type { MockData } from "./types";
import { useState } from "react";
import { PersonalForm } from "./PersonalForm";
import { ContactForm } from "./ContactForm";

interface ModalFormProps {
  open: boolean;
  data: MockData | null;
  onCancel: () => void;
}

export const ModalForm = ({ open, data, onCancel }: ModalFormProps) => {
  const [form] = Form.useForm();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<MockData | null>(null);

  const handleNext = async () => {
    const values = await form.validateFields();
    setFormData((prev) => ({ ...prev, ...values }) as MockData);
    setCurrentStep((prev) => prev + 1);
  };

  const handlePrev = () => {
    const values = form.getFieldsValue();
    setFormData((prev) => ({ ...prev, ...values }) as MockData);
    setCurrentStep((prev) => prev - 1);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const finalData = { ...formData, ...values } as MockData;
      console.log("Final Data:", finalData);
      onCancel();
    } catch (error) {
      console.error("Validation failed:", error);
    }
  };

  const afterOpenChange = (open: boolean) => {
    if (!open) return;

    if (data) {
      form.setFieldsValue(data);
      setFormData(data);
    } else {
      form.resetFields();
      setFormData(null);
    }
  };

  const afterClose = () => {
    form.resetFields();
    setFormData(null);
    setCurrentStep(0);
  };

  return (
    <Modal
      open={open}
      onCancel={onCancel}
      footer={null}
      centered
      title="Sample Modal"
      afterOpenChange={afterOpenChange}
      afterClose={afterClose}
    >
      <Form form={form} layout="vertical">
        {currentStep === 0 ? <PersonalForm /> : <ContactForm />}
      </Form>

      <Flex gap="small" className="my-4!">
        {currentStep > 0 && <Button onClick={handlePrev}>Previous</Button>}
        {currentStep < 1 ? (
          <Button type="primary" onClick={handleNext}>
            Next
          </Button>
        ) : (
          <Button type="primary" onClick={handleSubmit}>
            Submit
          </Button>
        )}
      </Flex>
    </Modal>
  );
};
