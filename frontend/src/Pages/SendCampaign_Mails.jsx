import { AppWindowIcon, CodeIcon } from "lucide-react"
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format, formatISO } from "date-fns";
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group"

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectLabel,
} from "@/components/ui/select"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useLocation, useNavigate } from "react-router-dom"
import { fetchWorkflows } from "../redux/features/Workflow_Slice"
import { fetchManual_LeadCategory } from "../redux/features/ManualLeadCategoryslice"
import { sendBulkEmails } from "../redux/features/EmailSlice"
import { fetchVerifiedMails, fetchVerifiedDomains } from "../redux/features/EmailSlice"
import { toast } from 'react-toastify';

const SendCampaign_Mails = () => {
  const dispatch = useDispatch()
  const { search } = useLocation()
  const user_info = useSelector(state => state.auth.user)
  const navigate = useNavigate()
  const query = new URLSearchParams(search)
  const templateId = query.get("templateId")
  const campaignId = Number(query.get("campaignId"))
  const verifiedEmails = useSelector(state => state.email.verifiedEmails || []);
  const verifiedDomains = useSelector(state => state.email.verifiedDomains || []);

  const emailCampaign = useSelector(state => state.email.campaign || [])
  const campaign = emailCampaign.find(c => c.id === campaignId)

  const workflows = useSelector(state => state.workflow.workflows || [])
  const manuaLeadCategories = useSelector(
    state => state.manualLeadCategory.manuaLeadCategories || []
  )

  const [activeTab, setActiveTab] = useState("submissions")
  const [emailTab, setEmailTab] = useState("domains")
  const [activeLeadFilter, setActiveLeadFilter] = useState(null)

  const [workflowSubmissionCategroy, setWorkflowSubmissionCategory] = useState(null)
  const [manualLeadCategory, setManualLeadCategory] = useState(null)
  const [workflowLeadCategroy, setWorkflowLeadCategory] = useState(null)
  const [manualCustomerCategory, setManualCustomerCategory] = useState(null)
  const [workflowCustomerCategroy, setWorkflowCustomerCategory] = useState(null)

  const [fromEmail, setFromEmail] = useState(undefined)
  const [emailError, setEmailError] = useState("")

  const [domainHeader, setDomainHeader] = useState("")

  const [sendType, setSendType] = useState("SEND_NOW");
  const [scheduleTime, setScheduledTime] = useState(null)



  useEffect(() => {
    dispatch(fetchWorkflows())
    dispatch(fetchManual_LeadCategory())
    dispatch(fetchVerifiedDomains())
    dispatch(fetchVerifiedMails());
  }, [dispatch])

  const tabSwitch = (value) => {
    setActiveTab(value)
    setActiveLeadFilter(null)
    setWorkflowSubmissionCategory(null)
    setManualLeadCategory(null)
    setWorkflowLeadCategory(null)
    setWorkflowCustomerCategory(null)
    setManualCustomerCategory(null)
  }

  const emailTabSwitch = (value) => {
    setEmailTab(value)
    setFromEmail("")
    setDomainHeader("")
  }
  const handleSubmitCampaign = async () => {
    console.log(scheduleTime)
    // return
    if (!campaign || !templateId) return;


    // 🔴 From email validation
    if (!fromEmail) {
      setEmailError("Please select an email");
      toast.error("Please select a from email");
      return;
    }
    if (emailTab === "domains" && !domainHeader) {
      toast.error("Please enter domain header");
      return;
    }
    if (sendType === "SCHEDULED" && !scheduleTime) {
      toast.error("Schedule time for campaign");
      return
    }


    // 🔴 Category validation based on tab
    if (activeTab === "submissions") {
      if (!workflowSubmissionCategroy) {
        toast.error("Please select a workflow submission category");
        return;
      }
    }

    if (activeTab === "leads") {
      if (activeLeadFilter === "manual" && !manualLeadCategory) {
        toast.error("Please select a manual lead category");
        return;
      }

      if (activeLeadFilter === "workflow" && !workflowLeadCategroy) {
        toast.error("Please select a workflow lead category");
        return;
      }

      if (!activeLeadFilter) {
        toast.error("Please select lead type (manual or workflow)");
        return;
      }
    }

    if (activeTab === "customers") {
      if (activeLeadFilter === "manual" && !manualCustomerCategory) {
        toast.error("Please select a manual customer category");
        return;
      }

      if (activeLeadFilter === "workflow" && !workflowCustomerCategroy) {
        toast.error("Please select a workflow customer category");
        return;
      }

      if (!activeLeadFilter) {
        toast.error("Please select customer type (manual or workflow)");
        return;
      }
    }

    // ✅ If all validations pass → send campaign
    const basePayload = {
      campaignId: campaign.id,
      subject: campaign.title,
      templateId,
      fromEmail: emailTab === "domains"
        ? `${domainHeader}@${fromEmail}`
        : fromEmail || "",
      scheduleTime,
      isScheduled : scheduleTime!== null ? true : false
    }

    // console.log(basePayload)


    try {
      let response;

      switch (activeTab) {
        case "submissions":
          response = await dispatch(
            sendBulkEmails({
              ...basePayload,
              categoryType: "Workflow_Submission_Category",
              data: workflowSubmissionCategroy,
              companyId: user_info.company.id,
            })
          ).unwrap();
          break;

        case "leads":
          response = await dispatch(
            sendBulkEmails({
              ...basePayload,
              categoryType:
                activeLeadFilter === "manual"
                  ? "Manual_Lead_Category"
                  : "Workflow_Lead_Category",
              data:
                activeLeadFilter === "manual"
                  ? manualLeadCategory
                  : workflowLeadCategroy,
              companyId: user_info.company.id,
            })
          ).unwrap();
          break;

        case "customers":
          response = await dispatch(
            sendBulkEmails({
              ...basePayload,
              categoryType:
                activeLeadFilter === "manual"
                  ? "Manual_Customer_Category"
                  : "Workflow_Customer_Category",
              data:
                activeLeadFilter === "manual"
                  ? manualCustomerCategory
                  : workflowCustomerCategroy,
              companyId: user_info.company.id,
            })
          ).unwrap();
          break;
      }

      if (response?.success) {
        toast.success("Campaign sent successfully");
        navigate("/email_campaign");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to send campaign");
    }
  };


  return (
    <div className="w-full min-h-[80vh] flex items-start justify-center py-10">
      <div className="flex w-full max-w-4xl flex-col ">
        <Tabs value={activeTab} onValueChange={tabSwitch} className="w-full">

          <TabsList className="grid grid-cols-3 w-full">
            <TabsTrigger value="submissions">Submissions</TabsTrigger>
            <TabsTrigger value="leads">Leads</TabsTrigger>
            <TabsTrigger value="customers">Customers</TabsTrigger>
          </TabsList>

          {/* ---------------- SUBMISSIONS TAB ---------------- */}
          <TabsContent value="submissions">
            <Card>
              <CardHeader>
                <CardTitle>Submissions</CardTitle>
                <CardDescription>Filter submissions</CardDescription>
              </CardHeader>

              <CardContent className="grid gap-4">
                <div className="grid gap-2">
                  <Label>Workflow Submissions</Label>

                  <Select onValueChange={(value) => {
                    setWorkflowSubmissionCategory({ id: value })
                  }}>
                    <SelectTrigger className="w-full cursor-pointer">
                      <SelectValue placeholder="Select workflow" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="all">All Workflow</SelectItem>
                      {workflows.map((workflow) => (
                        <SelectItem key={workflow.id} value={String(workflow.id)}>
                          {workflow.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ---------------- LEADS TAB ---------------- */}
          <TabsContent value="leads">
            <Card>
              <CardHeader>
                <CardTitle>Leads</CardTitle>
                <CardDescription>Filter leads by category</CardDescription>
              </CardHeader>

              <CardContent>
                <div className="grid gap-8">

                  {(activeLeadFilter === null || activeLeadFilter === "manual") && (
                    <div className="flex flex-col gap-2">
                      <Label className="font-semibold text-lg">Manual Leads</Label>
                      <Select
                        onValueChange={(value) => {
                          setManualLeadCategory({
                            id: value
                          })
                          setActiveLeadFilter("manual")
                        }}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Choose manual lead category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Manual Leads</SelectItem>
                          {manuaLeadCategories.map((c) => (
                            <SelectItem key={c.id} value={String(c.id)}>
                              {c.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {(activeLeadFilter === null || activeLeadFilter === "workflow") && (
                    <div className="flex flex-col gap-2">
                      <Label className="font-semibold text-lg">Workflow Leads</Label>
                      <Select
                        onValueChange={(value) => {
                          setWorkflowLeadCategory({ id: value })
                          setActiveLeadFilter("workflow")
                        }}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Choose workflow lead category" />
                        </SelectTrigger>

                        <SelectContent>
                          <SelectItem value="all">All Workflow lead</SelectItem>
                          {workflows.map((w) => (
                            <SelectItem key={w.id} value={String(w.id)}>
                              {w.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ---------------- CUSTOMERS TAB ---------------- */}
          <TabsContent value="customers">
            <Card>
              <CardHeader>
                <CardTitle>Customers</CardTitle>
                <CardDescription>Filter customers by category</CardDescription>
              </CardHeader>

              <CardContent className="grid gap-8">
                <div className="grid gap-8">

                  {(activeLeadFilter === null || activeLeadFilter === "manual") && (
                    <div className="grid gap-3">
                      <Label className="font-semibold text-lg">Manual Customers</Label>
                      <Select
                        onValueChange={(value) => {
                          setManualCustomerCategory({
                            id: value,
                            companyId: user_info.company.id
                          })
                          setActiveLeadFilter("manual")
                        }}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Choose manual customer category" />
                        </SelectTrigger>

                        <SelectContent>
                          <SelectItem value="all">All Manual Customers</SelectItem>
                          {manuaLeadCategories.map((c) => (
                            <SelectItem key={c.id} value={String(c.id)}>
                              {c.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {(activeLeadFilter === null || activeLeadFilter === "workflow") && (
                    <div className="grid gap-3">
                      <Label className="font-semibold text-lg">Workflow Customers</Label>
                      <Select
                        onValueChange={(value) => {
                          setWorkflowCustomerCategory({
                            id: value,
                            companyId: user_info.company.id
                          })
                          setActiveLeadFilter("workflow")
                        }}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Choose workflow customer category" />
                        </SelectTrigger>

                        <SelectContent>
                          <SelectItem value="all">All Workflow Customers</SelectItem>
                          {workflows.map((w) => (
                            <SelectItem key={w.id} value={String(w.id)}>
                              {w.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
        <hr className="my-10 border-t-2 border-gray-400" />
        <h3 className="text-center text-lg mb-1 ">Choose from Domain or Email <span className="text-red-500 font-bold">*</span></h3>
        <Tabs value={emailTab} onValueChange={emailTabSwitch} className="w-full">
          <TabsList className="grid grid-cols-3 w-full">
            <TabsTrigger value="domains">Domain</TabsTrigger>
            <TabsTrigger value="emails">Email</TabsTrigger>

          </TabsList>

          <TabsContent value="domains">
            <Card>
              <CardHeader>
                <CardTitle>Domain</CardTitle>
                <CardDescription>Select domain from here</CardDescription>
              </CardHeader>

              <CardContent>

                <Select
                  value={fromEmail}
                  onValueChange={(value) => {
                    setFromEmail(value)
                    setEmailError("")
                  }}
                >
                  <SelectTrigger className={`w-full  ${emailError ? "border-red-500 focus:ring-red-500" : ""}`}>
                    <SelectValue
                      placeholder="Choose mail to send from"
                      className="text-gray-400 data-[placeholder-shown]:text-gray-400"
                    />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Domains</SelectLabel>
                      {
                        verifiedDomains.length > 0 && verifiedDomains.filter(item => item.isVerified).map((item) => {
                          return <SelectItem key={item.id} value={item.domain}>{item.domain}</SelectItem>
                        })
                      }


                    </SelectGroup>
                  </SelectContent>
                </Select>
                {fromEmail && <Input type="text" onChange={(e) => setDomainHeader(e.target.value.trim())} value={domainHeader} className="mt-5 px-2" placeholder="custom header like scalo@" />}

                {fromEmail && domainHeader && <h2 className="mt-4">
                  Final email is: <span className=" px-5 text-blue-400 font-md">{`${domainHeader}@${fromEmail}`}</span>
                </h2>}
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="emails">
            <Card>
              <CardHeader>
                <CardTitle>Email</CardTitle>
                <CardDescription>Select email from here</CardDescription>
              </CardHeader>

              <CardContent>

                <Select
                  value={fromEmail}
                  onValueChange={(value) => {
                    setFromEmail(value)
                    setEmailError("")
                  }}
                >
                  <SelectTrigger className={`w-full  ${emailError ? "border-red-500 focus:ring-red-500" : ""}`}>
                    <SelectValue
                      placeholder="Choose mail to send from"
                      className="text-gray-400 data-[placeholder-shown]:text-gray-400"
                    />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Emails</SelectLabel>
                      {
                        verifiedEmails.length > 0 && verifiedEmails.filter(item => item.isVerified).map((item) => {
                          return <SelectItem key={item.id} value={item.email}>{item.email}</SelectItem>
                        })
                      }


                    </SelectGroup>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="mt-5">
          <h3 className="text-center text-lg mb-4 ">
            Send now or schedule for later
            <span className="text-red-500 font-bold px-1">*</span>
          </h3>

          <RadioGroup
            value={sendType}
            onValueChange={(value) => {
              console.log("Selected:", value);
              setSendType(value);
              setScheduledTime(null)
            }}
            className="flex w-full items-center gap-14 border p-5 rounded-md"
          >
            <div className="flex items-center gap-3 cursor-pointer">
              <RadioGroupItem value="SEND_NOW" id="sendnow" />
              <Label htmlFor="sendnow">Send now</Label>
            </div>

            <div className="flex items-center gap-3 cursor-pointer">
              <RadioGroupItem value="SCHEDULED" id="scheduled" />
              <Label htmlFor="scheduled">Schedule for later</Label>
            </div>
          </RadioGroup>
        </div>

        {
          sendType === "SCHEDULED" && <div className="border-1 mt-3 flex  items-center gap-14 p-4 rounded-md">

            <h3>Choose data and time from :</h3>
            <DatePicker
              placeholderText="Select start date and time"
              selected={scheduleTime}
              onChange={(date) => {
                setScheduledTime(date)
              }}
              showTimeSelect
              timeFormat="hh:mm aa"
              timeIntervals={1}
              dateFormat="dd-MM-yyyy h:mm aa"
              minDate={new Date()}
              className="w-full bg-black text-white  border border-gray-300 px-3 py-1 rounded-md  focus:outline-none cursor-pointer"
            />
          </div>
        }




        <div className="w-full flex justify-end mt-4">
          <Button className="px-6 py-2" onClick={handleSubmitCampaign}>
            Send Campaign
          </Button>
        </div>
      </div>
    </div>
  )
}

export default SendCampaign_Mails
