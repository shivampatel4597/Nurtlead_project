import React from 'react'
import { useEffect } from 'react'
import TriggerEvent from '../components/workflows/TriggerEvent'
import { useSelector, useDispatch } from 'react-redux'
import { useParams } from 'react-router-dom'
import { fetchWorkflows } from '../redux/features/Workflow_Slice'
const Workflowdetails = () => {
    const { workflow_id } = useParams()
    const dispatch = useDispatch()
    const workflows = useSelector(state => state.workflow.workflows || []);
    // console.log(workflows)
    const filterWorkflow = workflows.filter((workflow)=>workflow.id === Number(workflow_id))
const [clickedWorkflow ] = filterWorkflow
console.log(clickedWorkflow)
      useEffect(() => {
        console.log("Dispatching fetchWorkflows...");
        dispatch(fetchWorkflows());
      }, [dispatch]);
return (
  <>
    {clickedWorkflow ? (
      <TriggerEvent workflow={clickedWorkflow} />
    ) : (
    <div className="flex items-center justify-center min-h-screen">
        <span className="dotted_loader"></span>
      </div>
    )}
  </>
);

}

export default Workflowdetails