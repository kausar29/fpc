using Microsoft.Reporting.WebForms;
using ReportProject.GlobalModel;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

namespace ReportProject.FairShopManagement.SalesSummaryWithItem
{
    public partial class SalesSummaryWithItemRpt : System.Web.UI.Page  
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            if (!Page.IsPostBack)
            {
                string token = string.Empty;
                DateTime fromDate = DateTime.Today;
                DateTime toDate = fromDate;
                int transactionType = 0;
                int storeId = 0;
                int categoryId = 0;
                int subCategoryId = 0;
                int itemId = 0;
                int itemGroupId = 0;
                string memberShipNo = string.Empty;
                string invoiceNo = string.Empty;
                int requisitionType = 0;
                int orderType = 0;
                int groupYesNo = 0;
                int ispaidamount = 0;

                if (Request.QueryString["tkcnfrce"] != null)
                {
                    token = Request.QueryString["tkcnfrce"].ToString();
                    fromDate = Request.QueryString["fromdate"] == null ? fromDate : Convert.ToDateTime(Request.QueryString["fromdate"]);
                    toDate = Request.QueryString["todate"] == null ? toDate : Convert.ToDateTime(Request.QueryString["todate"]);
                    memberShipNo = Request.QueryString["membershipno"] == null ? "" : Request.QueryString["membershipno"].ToString();
                    transactionType = Request.QueryString["transactiontype"] == null ? transactionType : Convert.ToInt32(Request.QueryString["transactiontype"].ToString());
                    storeId = Request.QueryString["storeid"] == null ? transactionType : Convert.ToInt32(Request.QueryString["storeid"].ToString());

                    categoryId = Request.QueryString["categoryid"] == null ? categoryId : Convert.ToInt32(Request.QueryString["categoryid"].ToString());
                    subCategoryId = Request.QueryString["subcategoryid"] == null ? subCategoryId : Convert.ToInt32(Request.QueryString["subcategoryid"].ToString());
                    itemId = Request.QueryString["itemid"] == null ? itemId : Convert.ToInt32(Request.QueryString["itemid"].ToString());
                    itemGroupId = Request.QueryString["itemgroupid"] == null ? itemGroupId : Convert.ToInt32(Request.QueryString["itemgroupid"].ToString());
                    invoiceNo = Request.QueryString["invoiceno"] == null ? "" : Request.QueryString["invoiceno"].ToString();

                    requisitionType = Request.QueryString["requisitiontype"] == null ? -1 : Convert.ToInt32(Request.QueryString["requisitiontype"].ToString());
                    groupYesNo = Request.QueryString["companygroupyesno"] == null ? 0 : Convert.ToInt32(Request.QueryString["companygroupyesno"].ToString());
                    orderType = Request.QueryString["ordertype"] == null ? 0 : Convert.ToInt32(Request.QueryString["ordertype"].ToString());

                    ispaidamount = Request.QueryString["ispaidamount"] == null ? 0 : Convert.ToInt32(Request.QueryString["ispaidamount"].ToString()); 

                    generateReport(fromDate, toDate, transactionType, storeId, memberShipNo, new CommnFiles().ResetInvoiceNumber(invoiceNo),
                        categoryId, subCategoryId, itemId, itemGroupId, requisitionType, orderType, groupYesNo , ispaidamount);
                }
            }
        }
        protected void generateReport(DateTime fromDate, DateTime toDate, int transactionType,int storeId, string memberShipNo,
            int invoiceNo, int categoryId, int subCategoryId, int itemId, int itemGroupId, int requisitionType, int orderType,int groupYesNo, int ispaidamount)
        {
            DataTable dt = GetSPResult(fromDate, toDate, transactionType,storeId, memberShipNo,
                invoiceNo, categoryId, subCategoryId, itemId, itemGroupId, requisitionType, orderType,groupYesNo, ispaidamount);

            DataTable dt1 = GetSPResult1(fromDate, toDate, transactionType, storeId, memberShipNo,
             invoiceNo, categoryId, subCategoryId, itemId, itemGroupId, requisitionType, orderType, groupYesNo, ispaidamount);

            DataTable dt3 = GetSPResult3( transactionType, storeId, memberShipNo, categoryId, subCategoryId, itemId,  orderType); 
            DataTable dt4 = GetSPResult4(transactionType, storeId, memberShipNo, categoryId, subCategoryId, itemId, orderType);

            ReportDataSource rd = new ReportDataSource("SalesSummaryDataSet", dt);
            ReportDataSource rd1 = new ReportDataSource("SalesSummaytItemWiseDataSet", dt1);
            ReportDataSource rd3 = new ReportDataSource("CurrentMonthDataSet", dt3);
            ReportDataSource rd4 = new ReportDataSource("CurrentYearDataSet", dt4);

            ReportViewer1.LocalReport.DataSources.Add(rd);
            ReportViewer1.LocalReport.DataSources.Add(rd1);
            ReportViewer1.LocalReport.DataSources.Add(rd3);
            ReportViewer1.LocalReport.DataSources.Add(rd4); 
            ReportViewer1.LocalReport.DisplayName = "Sales_Summary_" + DateTime.Now.ToString("yyyyMMMddhhmmsstt");

            string reportType = Request.QueryString["name"] ?? "Summary"; 

            if (reportType == "item")
            {
                ReportViewer1.LocalReport.ReportPath = Server.MapPath("~/FairShopManagement/SalesSummaryItem/SalesSummaryItemRpt.rdlc");
            }
            else if (reportType == "employee")
            {
                ReportViewer1.LocalReport.ReportPath = Server.MapPath("~/FairShopManagement/SalesSummaryItem/SalesSummaryEmployeeRpt.rdlc");
            }
            else
            {
                ReportViewer1.LocalReport.ReportPath = Server.MapPath("~/FairShopManagement/SalesSummaryWithItem/SalesSummaryWithItemRpt.rdlc");
            }

            ReportViewer1.LocalReport.Refresh();
        }

        private DataTable GetSPResult(DateTime fromDate, DateTime toDate, int transactionType,int storeId, string memberShipNo,
            int invoiceNo, int categoryId, int subCategoryId, int itemId, int itemGroupId, int requisitionType, int orderType, int groupYesNo, int ispaidamount)
        {
            DataTable ResultsTable = new DataTable();
            SqlConnection conn = new SqlConnection(ConfigurationManager.ConnectionStrings["SqlFairShop"].ConnectionString);

            try
            {
                SqlCommand cmd = new SqlCommand("RPT_FSM_Sales_Summary_Select", conn);
                cmd.Parameters.AddWithValue("@FromDate", fromDate);
                cmd.Parameters.AddWithValue("@ToDate", toDate);
                cmd.Parameters.AddWithValue("@PayrollId", transactionType==0?-1: transactionType);
                cmd.Parameters.AddWithValue("@StoreId", storeId);
                cmd.Parameters.AddWithValue("@MemberShipNo", memberShipNo);
          //      cmd.Parameters.AddWithValue("@DeliverySlipNo", invoiceNo);
                cmd.Parameters.AddWithValue("@CategoryId", categoryId);
                cmd.Parameters.AddWithValue("@SubCategoryId", subCategoryId);
                cmd.Parameters.AddWithValue("@ItemId", itemId);
                cmd.Parameters.AddWithValue("@ItemGroupId", itemGroupId);
                cmd.Parameters.AddWithValue("@RequisitionType", requisitionType);
                cmd.Parameters.AddWithValue("@OrderTypeNo", orderType);
                cmd.Parameters.AddWithValue("@CompanyGroupYesNo",  groupYesNo);
                cmd.Parameters.AddWithValue("@ispaidamount", ispaidamount);
                cmd.CommandType = CommandType.StoredProcedure;

                SqlDataAdapter adapter = new SqlDataAdapter(cmd);
                adapter.Fill(ResultsTable);
            }
            //SalesSummaryRpt.rdlc
            catch (Exception ex)
            {
                throw ex;
                //Response.Write(ex.ToString());
            }
            finally
            {
                if (conn != null)
                {
                    conn.Close();
                }
            }

            return ResultsTable;
        }
        private DataTable GetSPResult1(DateTime fromDate, DateTime toDate, int transactionType, int storeId, string memberShipNo,
           int invoiceNo, int categoryId, int subCategoryId, int itemId, int itemGroupId, int requisitionType, int orderType, int groupYesNo, int ispaidamount)
        {
            DataTable ResultsTable = new DataTable();
            SqlConnection conn = new SqlConnection(ConfigurationManager.ConnectionStrings["SqlFairShop"].ConnectionString);

            try
            {
                SqlCommand cmd = new SqlCommand("RPT_FSM_Sales_Summary_Item_Wise", conn);
                cmd.Parameters.AddWithValue("@FromDate", fromDate); 
                cmd.Parameters.AddWithValue("@ToDate", toDate);
                cmd.Parameters.AddWithValue("@PayrollId", transactionType == 0 ? -1 : transactionType);
                cmd.Parameters.AddWithValue("@StoreId", storeId);
                cmd.Parameters.AddWithValue("@MemberShipNo", memberShipNo);
                //cmd.Parameters.AddWithValue("@DeliverySlipNo", invoiceNo);
                cmd.Parameters.AddWithValue("@CategoryId", categoryId);
                cmd.Parameters.AddWithValue("@SubCategoryId", subCategoryId);
                cmd.Parameters.AddWithValue("@ItemId", itemId);
                cmd.Parameters.AddWithValue("@ItemGroupId", itemGroupId);
                cmd.Parameters.AddWithValue("@RequisitionType", requisitionType);
                cmd.Parameters.AddWithValue("@OrderTypeNo", orderType);
                cmd.Parameters.AddWithValue("@CompanyGroupYesNo", groupYesNo);
                cmd.Parameters.AddWithValue("@ispaidamount", ispaidamount);
                cmd.CommandType = CommandType.StoredProcedure;

                SqlDataAdapter adapter = new SqlDataAdapter(cmd);
                adapter.Fill(ResultsTable);
            }
            //SalesSummaryRpt.rdlc
            catch (Exception ex)
            {
                throw ex;
                //Response.Write(ex.ToString());
            }
            finally
            {
                if (conn != null)
                {
                    conn.Close();
                }
            }

            return ResultsTable;
        }

        private DataTable GetSPResult3( int transactionType, int storeId, string memberShipNo, int categoryId, int subCategoryId, int itemId,  int orderType)
        {
            DataTable ResultsTable = new DataTable();
            SqlConnection conn = new SqlConnection(ConfigurationManager.ConnectionStrings["SqlFairShop"].ConnectionString);

            try
            {
                               
                SqlCommand cmd = new SqlCommand("RPT_FSM_Sales_Summary_Current_Month", conn);
                cmd.Parameters.AddWithValue("@PayrollId", transactionType == 0 ? -1 : transactionType);
                cmd.Parameters.AddWithValue("@StoreId", storeId);
                cmd.Parameters.AddWithValue("@MemberShipNo", memberShipNo);
                cmd.Parameters.AddWithValue("@CategoryId", categoryId);
                cmd.Parameters.AddWithValue("@SubCategoryId", subCategoryId);
                cmd.Parameters.AddWithValue("@ItemId", itemId);
                cmd.Parameters.AddWithValue("@OrderTypeNo", orderType);
                cmd.CommandType = CommandType.StoredProcedure;
                SqlDataAdapter adapter = new SqlDataAdapter(cmd);
                adapter.Fill(ResultsTable);
            }
            //SalesSummaryRpt.rdlc
            catch (Exception ex)
            {
                throw ex;
                //Response.Write(ex.ToString());
            }
            finally
            {
                if (conn != null)
                {
                    conn.Close();
                }
            }

            return ResultsTable;
        }
        private DataTable GetSPResult4(int transactionType, int storeId, string memberShipNo, int categoryId, int subCategoryId, int itemId, int orderType)
        {
            DataTable ResultsTable = new DataTable();
            SqlConnection conn = new SqlConnection(ConfigurationManager.ConnectionStrings["SqlFairShop"].ConnectionString);

            try
            {

                SqlCommand cmd = new SqlCommand("RPT_FSM_Sales_Summary_Current_Year", conn);
                cmd.CommandTimeout = 300; // Set timeout to 120 seconds (or any higher value)

                cmd.Parameters.AddWithValue("@PayrollId", transactionType == 0 ? -1 : transactionType);
                cmd.Parameters.AddWithValue("@StoreId", storeId);
                cmd.Parameters.AddWithValue("@MemberShipNo", memberShipNo);
                cmd.Parameters.AddWithValue("@CategoryId", categoryId);
                cmd.Parameters.AddWithValue("@SubCategoryId", subCategoryId);
                cmd.Parameters.AddWithValue("@ItemId", itemId);
                cmd.Parameters.AddWithValue("@OrderTypeNo", orderType);
                cmd.CommandType = CommandType.StoredProcedure;
                SqlDataAdapter adapter = new SqlDataAdapter(cmd);
                adapter.Fill(ResultsTable);
            }
            //SalesSummaryRpt.rdlc
            catch (Exception ex)
            {
                throw ex;
                //Response.Write(ex.ToString());
            }
            finally
            {
                if (conn != null)
                {
                    conn.Close();
                }
            }

            return ResultsTable;
        }
    }
}