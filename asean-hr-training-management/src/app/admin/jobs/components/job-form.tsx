"use client";

import { CreateJobRequest } from "@/types/job/requests/create-job.type";
import { Label } from "@components/label";
import { useForm } from "@hooks/*";
import { Button, Form, Input } from "antd";

// export interface IJobFormProps {}

export function JobForm() {
  const [form, rule] = useForm(CreateJobRequest);

  return (
    <div className='p-5 bg-white/90 rounded-lg flex-col justify-between items-end inline-flex w-full'>
      <Form form={form} className='grid grid-cols-2 gap-x-[50px] gap-y-7 w-full'>
        <Form.Item name='id' rules={[rule]} style={{ marginBottom: 16 }}>
          <div>
            <Label required>ID</Label>
            <Input placeholder='ID' className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]' />
          </div>
        </Form.Item>
        <Form.Item name='title' rules={[rule]} style={{ marginBottom: 16 }}>
          <div>
            <Label required>Job Name</Label>
            <Input placeholder='Name' className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]' />
          </div>
        </Form.Item>
        <Form.Item name='companyNane' rules={[rule]} style={{ marginBottom: 16 }}>
          <div>
            <Label required>Company Name</Label>
            <Input placeholder='Company Name' className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]' />
          </div>
        </Form.Item>
        <Form.Item name='salary' rules={[rule]} style={{ marginBottom: 16 }}>
          <div>
            <Label required>Salary</Label>
            <div className='flex flex-row gap-5 items-center'>
              <Input placeholder='From' className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]' />
              <span className='text-black/90 text-base font-light'>to</span>
              <Input placeholder='To' className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]' />
            </div>
          </div>
        </Form.Item>
        <Form.Item name='experience' rules={[rule]} style={{ marginBottom: 16 }}>
          <div>
            <Label required>Experience</Label>
            <Input placeholder='Experience' className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]' />
          </div>
        </Form.Item>
        <Form.Item name='country' rules={[rule]} style={{ marginBottom: 16 }}>
          <div>
            <Label required>Country</Label>
            <Input placeholder='Country' className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]' />
          </div>
        </Form.Item>
        <Form.Item name='address' rules={[rule]} style={{ marginBottom: 16 }}>
          <div>
            <Label required>Address</Label>
            <Input placeholder='Address' className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]' />
          </div>
        </Form.Item>
        <Form.Item name='numPeopleRequired' rules={[rule]} style={{ marginBottom: 16 }}>
          <div>
            <Label required>Number of personnel</Label>
            <Input
              placeholder='Number of personnel'
              className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]'
            />
          </div>
        </Form.Item>
        <Form.Item name='phone' rules={[rule]} style={{ marginBottom: 16 }}>
          <div>
            <Label required>Contact Number</Label>
            <Input placeholder='Contact Number' className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]' />
          </div>
        </Form.Item>
        <Form.Item name='emailContact' rules={[rule]} style={{ marginBottom: 16 }}>
          <div>
            <Label required>Email Contact</Label>
            <Input placeholder='Email Contact' className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]' />
          </div>
        </Form.Item>
        <Form.Item name='applicationDeadline' rules={[rule]} style={{ marginBottom: 16 }}>
          <div>
            <Label required>Application Deadline</Label>
            <Input
              placeholder='Application Deadline'
              className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]'
            />
          </div>
        </Form.Item>
        <Form.Item name='other' rules={[rule]} style={{ marginBottom: 16 }}>
          <div>
            <Label required>Other</Label>
            <Input placeholder='Other' className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]' />
          </div>
        </Form.Item>
        <Form.Item name='logo' rules={[rule]} style={{ marginBottom: 16 }} className='col-span-2'>
          <div>
            <Label required>Logo</Label>
            <Input placeholder='Logo' className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]' />
          </div>
        </Form.Item>
        <Form.Item name='summary' rules={[rule]} style={{ marginBottom: 16 }} className='col-span-2'>
          <div>
            <Label required>Summary</Label>
            <Input.TextArea placeholder='Summary' className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]' />
          </div>
        </Form.Item>
        <Form.Item name='description' rules={[rule]} style={{ marginBottom: 16 }} className='col-span-2'>
          <div>
            <Label required>Description</Label>
            <Input.TextArea
              placeholder='Description'
              className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]'
            />
          </div>
        </Form.Item>
        <Form.Item name='remark' rules={[rule]} style={{ marginBottom: 16 }} className='col-span-2'>
          <div>
            <Label required>Remark</Label>
            <Input.TextArea placeholder='Remark' className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]' />
          </div>
        </Form.Item>
        <Form.Item name='benefit' rules={[rule]} style={{ marginBottom: 16 }} className='col-span-2'>
          <div>
            <Label required>Benefit</Label>
            <Input.TextArea placeholder='Benefit' className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]' />
          </div>
        </Form.Item>
        <Form.Item name='requirement' rules={[rule]} style={{ marginBottom: 16 }} className='col-span-2'>
          <div>
            <Label required>Requirement</Label>
            <Input.TextArea
              placeholder='Requirement'
              className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]'
            />
          </div>
        </Form.Item>
        <div className='col-span-2 flex justify-end'>
          <Button type='primary' className='!px-[13px] !py-[9px] !bg-red-light !rounded-md'>
            <span className='text-white/90 text-sm font-normal'>Add new</span>
          </Button>
        </div>
      </Form>
    </div>
  );
}
