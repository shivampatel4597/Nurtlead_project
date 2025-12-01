import { AppWindowIcon, CodeIcon } from "lucide-react"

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
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { useSelector } from "react-redux"
import { useLocation } from "react-router-dom"
import { fetchWorkflows } from "../redux/features/Workflow_Slice"

import { fetchManual_LeadCategory } from "../redux/features/ManualLeadCategoryslice"
import { sendBulkEmails } from "../redux/features/EmailSlice"
const SendCampaign_Mails = () => {
  const dispatch = useDispatch()
  const { search } = useLocation();
  const query = new URLSearchParams(search);
  const templateId = query.get("templateId");
  const campaignId = query.get("campaignId");
  const emailCampaign = useSelector(state => state.email.campaign || []);
  const campaign = emailCampaign.find((campaign) => campaign.id === Number(campaignId))
  console.log(campaign)
  const workflows = useSelector((state) => state.workflow.workflows || []);
  const manuaLeadCategories = useSelector((state) => state.manualLeadCategory.manuaLeadCategories)
  const manuaLeadCategoryLoading = useSelector((state) => state.manualLeadCategory.manuaLeadCategoryLoading)
  const [activeTab, setActiveTab] = useState("submissions")
  const [activeLeadFilter, setActiveLeadFilter] = useState(null);

  const [workflowSubmissionCategroy, setWorkflowSubmissionCategory] = useState(null);
  const [manualLeadCategory, setManualLeadCategory] = useState(null);
  const [workflowLeadCategroy, setWorkflowLeadCategory] = useState(null);
  const [manualCustomerCategory, setManualCustomerCategory] = useState(null);
  const [workflowCustomerCategroy, setWorkflowCustomerCategory] = useState(null);
  const [allCustomer, setAllCustomers] = useState(null)
  useEffect(() => {
    dispatch(fetchWorkflows());
    dispatch(fetchManual_LeadCategory());
  }, [dispatch]);

  const tabSwitch = (value) => {
    setActiveTab(value);
    setActiveLeadFilter(null)
    setWorkflowSubmissionCategory(null)
    setManualLeadCategory(null)
    setWorkflowLeadCategory(null)
    setWorkflowCustomerCategory(null)
    setManualCustomerCategory(null)
  }

  const handleSubmitCampaign = () => {
    switch (activeTab) {
      case "submissions":
        dispatch(sendBulkEmails({campaignId:campaign.id, companyId:campaign.companyId, categoryType: "Workflow_Submission_Category",subject:campaign.title, templateId, workflowSubmissionCategroy }))
        break;

      case "leads":
        if (activeLeadFilter === "manual") {

          dispatch(sendBulkEmails({ categoryType: "Manual_Lead_Category",subject:campaign.title,  templateId, manualLeadCategory }))
        } else {

          dispatch(sendBulkEmails({campaignId:campaign.id, companyId:campaign.companyId, categoryType: "Workflow_Lead_Category",subject:campaign.title,  templateId, workflowLeadCategroy }))
        }
        break;

      case "customers":
        if (activeLeadFilter === "manual") {

          dispatch(sendBulkEmails({ categoryType: "Manual_Customer_Category",subject:campaign.title,  templateId, manualCustomerCategory }))
        } else {

          dispatch(sendBulkEmails({ categoryType: "Workflow_Customer_Category",subject:campaign.title,  templateId, workflowCustomerCategroy }))
        }
        break;

      default:
        console.log("Invalid tab");
    }
  };

  return (
    <div className="w-full min-h-[80vh] flex items-start justify-center py-10">
      <div className="flex w-full max-w-4xl flex-col gap-6">
        <Tabs defaultValue={activeTab} onValueChange={(value) => tabSwitch(value)} className="w-full" >

          {/* Tabs Header */}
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
                    setWorkflowSubmissionCategory(value)
                  }}>
                    <SelectTrigger className="w-3/4 cursor-pointer">
                      <SelectValue placeholder="Select workflow" />
                    </SelectTrigger>

                    <SelectContent >
                      {/* STATIC OPTION */}
                      <SelectItem value="all_workflow">All Workflow</SelectItem>

                      {/* DYNAMIC OPTIONS */}
                      {workflows?.map((workflow) => (
                        <SelectItem key={workflow.id} value={workflow}>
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

                  {/* Manual Leads */}
                  {(activeLeadFilter === null || activeLeadFilter === "manual") && (
                    <div className="flex flex-col gap-2">
                      <Label className="font-semibold text-lg">Manual Leads</Label>
                      <Select
                        onValueChange={(value) => {
                          setManualLeadCategory(value)
                          setActiveLeadFilter("manual")
                        }}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Choose manual lead category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all_manual_leads">All Manual Leads</SelectItem>
                          {manuaLeadCategories?.map((c) => (
                            <SelectItem key={c.id} value={c}>
                              {c.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {/* Workflow Leads */}
                  {(activeLeadFilter === null || activeLeadFilter === "workflow") && (
                    <div className="flex flex-col gap-2">
                      <Label className="font-semibold text-lg">Workflow Leads</Label>

                      <Select
                        onValueChange={(value) => {
                          setWorkflowLeadCategory(value)
                          setActiveLeadFilter("workflow")
                        }}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Choose workflow lead category" />
                        </SelectTrigger>

                        <SelectContent>
                          <SelectItem value="all_workflow">All Workflow</SelectItem>
                          {workflows?.map((w) => (
                            <SelectItem key={w.id} value={w}>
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

                  {/* ---------- All Customers ---------- */}
                  {(activeLeadFilter === null) && (
                    <div className="grid gap-3">
                      <Label className="font-semibold text-lg">All Customers</Label>
                      <Select
                        onValueChange={(value) => {
                          // setManualLead(null);
                          // setWorkflowLead(null);
                          // setActiveLeadFilter(null);
                          setAllCustomers(value)
                        }}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Choose" />
                        </SelectTrigger>

                        <SelectContent>
                          <SelectItem value="all_customers">Manual + Workflow</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {/* ---------- Manual Customers ---------- */}
                  {(activeLeadFilter === null || activeLeadFilter === "manual") && (
                    <div className="grid gap-3">
                      <Label className="font-semibold text-lg">Manual Customers</Label>
                      <Select
                        onValueChange={(value) => {
                          setManualCustomerCategory(value)
                          setActiveLeadFilter("manual");
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Choose manual customer category" />
                        </SelectTrigger>

                        <SelectContent>
                          <SelectItem value="all_manual_customers">All Manual Customers</SelectItem>
                          {manuaLeadCategories?.map((c) => (
                            <SelectItem key={c.id} value={c}>{c.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {/* ---------- Workflow Customers ---------- */}
                  {(activeLeadFilter === null || activeLeadFilter === "workflow") && (
                    <div className="grid gap-3">
                      <Label className="font-semibold text-lg">Workflow Customers</Label>
                      <Select
                        onValueChange={(value) => {
                          setWorkflowCustomerCategory(value)
                          setActiveLeadFilter("workflow");
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Choose workflow customer category" />
                        </SelectTrigger>

                        <SelectContent>
                          <SelectItem value="all_workflow_customers">All Workflow Customers</SelectItem>
                          {workflows?.map((w) => (
                            <SelectItem key={w.id} value={w}>{w.name}</SelectItem>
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
        {/* Submit / Send Button */}
        <div className="w-full flex justify-end mt-4">
          <Button
            className="px-6 py-2"
            onClick={handleSubmitCampaign}
          >
            Send Campaign
          </Button>
        </div>

      </div>
    </div>
  );
}

export default SendCampaign_Mails;
