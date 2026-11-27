"use client";

import { branchRepository } from "@/repositories/branch/branch.repository";
import { companyRepository } from "@/repositories/company/company.repository";
import { fetchAllCities, fetchCitesByState } from "@/stores/slices/city-slice";
import { fetchCompanies } from "@/stores/slices/company-slice";
import { fetchCountries } from "@/stores/slices/country-slice";
import { fetchAllDistricts, fetchDistrictsByCity } from "@/stores/slices/district-slice";
import { fetchAllStates, fetchStatesByCountry } from "@/stores/slices/state-slice";
import { paddings, texts } from "@/text";
import { CreateBranchRequest } from "@/types/branches";
import Button from "@components/button";
import { Label } from "@components/label";
import SelectField from "@components/select-field";
import SelectSearch from "@components/select-search";
import { useForm } from "@hooks/*";
import { RootState, AppDispatch } from "@stores/*";
import { Form, Input, Radio, Space } from "antd";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const optionsCountryCodes = [
  {
    value: "+81",
    label: "+81",
  },
  {
    value: "+65",
    label: "+65",
  },
  {
    value: "+60",
    label: "+60",
  },
  {
    value: "+84",
    label: "+84",
  },
  {
    value: "+66",
    label: "+66",
  },
  {
    value: "+62",
    label: "+62",
  },
];

interface BranchProp {
  branchId?: string;
}

export function BranchForm({ branchId }: BranchProp) {
  const dispatch: AppDispatch = useDispatch();
  const { countries } = useSelector((state: RootState) => state.country);
  const { states } = useSelector((state: RootState) => state.state);
  const { cities } = useSelector((state: RootState) => state.city);
  const { districts } = useSelector((state: RootState) => state.district);
  const [form, rule] = useForm(CreateBranchRequest);

  const [selectedCompany, setSelectedCompany] = useState<string>("");
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedCity, setSelectedCity] = useState<string>("");
  const [selectedDistrict, setSelectedDistrict] = useState<string>("");
  const [countryCode, setCountryCode] = useState<string>(optionsCountryCodes[0]?.value);
  const [isPrimary, setIsPrimary] = useState<boolean>(false);

  useEffect(() => {
    dispatch(fetchCountries({ page: 1, limit: 10 }));
    dispatch(fetchAllStates({ page: 1, limit: 10 }));
    dispatch(fetchAllCities({ page: 1, limit: 10 }));
    dispatch(fetchAllDistricts({ page: 1, limit: 10 }));
  }, [dispatch]);

  function splitPhoneNumber(phone: string): { countryCode: string; phoneNumber: string } {
    const phoneRegex = /^(\+\d{1,2})(\d+)$/;
    const match = phone.match(phoneRegex);

    if (match) {
      return {
        countryCode: match[1],
        phoneNumber: match[2],
      };
    } else {
      throw new Error("Invalid phone number format");
    }
  }

  const fetchInfoCompany = async () => {
    if (selectedCompany) {
      try {
        const companyData = await companyRepository.getDetailCompany(selectedCompany);
        console.log("companyData", companyData);
      } catch (error) {
        console.error("Error fetching company data:", error);
      }
    }
  };

  useEffect(() => {
    const fetchBranchData = async () => {
      if (!branchId) return;
      try {
        const branchData = await branchRepository.getDetailBranch(branchId);
        const { countryCode, phoneNumber } = splitPhoneNumber(branchData.phone);

        if (branchData) {
          form.setFieldsValue({
            companyId: branchData.company.name,
            name: branchData.name,
            phone: phoneNumber,
            address: branchData.address,
            countryId: branchData.country.id,
            stateId: branchData.state.id,
            cityId: branchData.city.id,
            districtId: branchData.district.id,
            isPrimary: branchData.isPrimary,
            email: branchData.email,
          });
          setCountryCode(countryCode);
          setSelectedCompany(branchData.company.id);
          setSelectedCountry(branchData.country.id);
          setSelectedState(branchData.state.id);
          setSelectedCity(branchData.city.id);
          setSelectedDistrict(branchData.district.id);
          setIsPrimary(branchData.isPrimary);
        }
      } catch (error) {
        console.error("Error fetching branch data:", error);
      }
    };
    fetchBranchData();
  }, [branchId, form]);

  console.log("countryCode", countryCode);

  useEffect(() => {
    if (selectedCountry) {
      dispatch(fetchStatesByCountry({ countryId: selectedCountry, page: 1, limit: 10 }));
    } else {
      dispatch(fetchAllStates({ page: 1, limit: 10 }));
    }
    if (!selectedCountry) {
      setSelectedState("");
      setSelectedCity("");
      setSelectedDistrict("");
    }
  }, [selectedCountry, dispatch]);

  useEffect(() => {
    if (selectedState) {
      dispatch(fetchCitesByState({ stateId: selectedState, page: 1, limit: 10 }));
    } else {
      dispatch(fetchAllCities({ page: 1, limit: 10 }));
    }

    if (!selectedState) {
      setSelectedCity("");
      setSelectedDistrict("");
    }
  }, [selectedState, dispatch]);

  useEffect(() => {
    if (selectedCity) {
      dispatch(fetchDistrictsByCity({ cityId: selectedCity, page: 1, limit: 10 }));
    } else {
      dispatch(fetchAllDistricts({ page: 1, limit: 10 }));
    }
    if (!selectedCity) {
      setSelectedDistrict("");
    }
  }, [selectedCity, dispatch]);

  const optionsCountries = countries.map((country) => ({
    value: country.id,
    label: country.name,
  }));
  const optionsStates = states.map((state) => ({
    value: state.id,
    label: state.name,
  }));
  const optionsCities = cities.map((city) => ({
    value: city.id,
    label: city.name,
  }));
  const optionsDistricts = districts.map((district) => ({
    value: district.id,
    label: district.name,
  }));

  const handleChangeCompany = (selectedValue: string) => {
    setSelectedCompany(selectedValue);
    form.setFieldsValue({ companyId: selectedValue });
  };

  const handleChangeCountry = (selectedValue: string) => {
    setSelectedCountry(selectedValue);
    form.setFieldsValue({ countryId: selectedValue });
    setSelectedState("");
    setSelectedCity("");
    setSelectedDistrict("");
  };

  const handleChangeState = (selectedValue: string) => {
    setSelectedState(selectedValue);
    form.setFieldsValue({ stateId: selectedValue });
    setSelectedCity("");
    setSelectedDistrict("");
  };

  const handleChangeCity = (selectedValue: string) => {
    setSelectedCity(selectedValue);
    form.setFieldsValue({ cityId: selectedValue });
    setSelectedDistrict("");
  };

  const handleChangeDistrict = (selectedValue: string) => {
    setSelectedDistrict(selectedValue);
    form.setFieldsValue({ districtId: selectedValue });
  };

  const handleSubmitForm = async (values: CreateBranchRequest) => {
    try {
      const { name, phone, email, address } = values;
      const fullPhone = `${countryCode}${phone}`;
      console.log("fullPhone", fullPhone);

      const branchData = {
        name,
        isPrimary,
        phone: fullPhone,
        email,
        address,
        countryId: selectedCountry,
        stateId: selectedState,
        cityId: selectedCity,
        districtId: selectedDistrict,
        companyId: selectedCompany,
      };

      let response;
      if (branchId) {
        response = await branchRepository.updateAdminBranch(branchId, branchData);
        if (response) {
          toast.success("Branch updated successfully!");
        } else {
          toast.error("Error updating branch!");
        }
      } else {
        response = await branchRepository.createAdminBranch(branchData);
        if (response) {
          toast.success("Branch created successfully!");
        } else {
          toast.error("Error creating branch!");
        }
      }
      if (response) {
        form.resetFields();
        setSelectedCompany("");
        setSelectedCountry("");
        setSelectedState("");
        setSelectedCity("");
        setSelectedDistrict("");
      }
    } catch (error) {
      toast.error("Error branch!");
    }
  };

  return (
    <div
      className={`${paddings.contentTable} bg-white/90 rounded-lg flex-col justify-between items-end inline-flex w-full`}
    >
      <Form form={form} className='grid grid-cols-2 gap-4 w-full' onFinish={handleSubmitForm}>
        <Form.Item name='companyId' rules={[rule]}>
          <div>
            <Label required>Company Name</Label>
            {/* <SelectSearch
              options={optionsCompanies}
              value={selectedCompany}
              onChange={(selectedValue) => handleChangeCompany(selectedValue)}
              placeholder='Selected...'
              disabled={branchId ? true : false}
            /> */}
          </div>
        </Form.Item>

        <div>
          <Label required>Brand Name</Label>
          <Form.Item name='name' rules={[rule]}>
            <Input
              placeholder='Branch Name'
              className={`!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9] ${texts.placeholder}`}
            />
          </Form.Item>
        </div>

        <div>
          <Label required>Contact Number</Label>
          <Space.Compact className='w-full flex'>
            <SelectField
              options={optionsCountryCodes}
              value={countryCode}
              onChange={(value) => setCountryCode(value)}
              className={`flex-none w-24`}
              rounded='rounded-l-lg'
            />
            <Form.Item name='phone' rules={[rule]} className='grow'>
              <Input
                // value={form.getFieldValue("phone")}
                // onChange={(e) => form.setFieldsValue({ phone: e.target.value })}
                className={`!rounded-r-md !py-[8px] !text-black/70 !border-l-0 border-y border-r !border-[#e9e9e9] ${texts.placeholder}`}
                type='number'
              />
            </Form.Item>
          </Space.Compact>
        </div>

        <div>
          <Label required>Email Contact</Label>
          <Form.Item name='email' dependencies={["email"]} rules={[rule]}>
            <Input
              // value={form.getFieldValue("email") || ""}
              // onChange={(e) => form.setFieldsValue({ email: e.target.value })}
              placeholder='Email Contact'
              className={`!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9] ${texts.placeholder}`}
            />
          </Form.Item>
        </div>

        <Form.Item name='countryId' rules={[rule]}>
          <div>
            <Label required>Country</Label>
            <SelectSearch
              options={optionsCountries}
              value={selectedCountry}
              onChange={(selectedValue) => handleChangeCountry(selectedValue)}
              placeholder='Selected...'
            />
          </div>
        </Form.Item>

        <Form.Item name='stateId' rules={[rule]}>
          <div>
            <Label required>State</Label>
            <SelectSearch
              options={optionsStates}
              value={selectedState}
              onChange={(selectedValue) => handleChangeState(selectedValue)}
              placeholder='Selected...'
            />
          </div>
        </Form.Item>

        <Form.Item name='cityId' rules={[rule]}>
          <div>
            <Label required>City</Label>
            <SelectSearch
              options={optionsCities}
              value={selectedCity}
              onChange={(selectedValue) => handleChangeCity(selectedValue)}
              placeholder='Selected...'
            />
          </div>
        </Form.Item>

        <Form.Item name='districtId' rules={[rule]}>
          <div>
            <Label required>District</Label>
            <SelectSearch
              options={optionsDistricts}
              value={selectedDistrict}
              onChange={(selectedValue) => handleChangeDistrict(selectedValue)}
              placeholder='Selected...'
            />
          </div>
        </Form.Item>

        <div>
          <Label required>Address</Label>
          <Form.Item name='address' rules={[rule]}>
            <Input
              placeholder='Address'
              className={`!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9] ${texts.placeholder}`}
            />
          </Form.Item>
        </div>

        <div>
          <Label required>Is Primary</Label>
          <Form.Item name='isPrimary' valuePropName='checked' rules={[rule]}>
            <Radio.Group onChange={(e) => setIsPrimary(e.target.value)} value={isPrimary}>
              <Radio value={true} className='custom-radio'>
                Yes
              </Radio>
              <Radio value={false} className='custom-radio'>
                No
              </Radio>
            </Radio.Group>
          </Form.Item>
        </div>

        <div className='col-span-2 flex justify-end'>
          <Button type='submit' title={`${branchId ? "Update" : "Add"} `} />
        </div>
      </Form>
      <ToastContainer position='bottom-left' />
    </div>
  );
}
