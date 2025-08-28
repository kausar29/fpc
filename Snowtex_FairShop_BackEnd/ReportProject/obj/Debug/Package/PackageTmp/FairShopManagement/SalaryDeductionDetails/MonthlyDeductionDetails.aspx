<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="MonthlyDeductionDetails.aspx.cs" Inherits="ReportProject.FairShopManagement.SalaryDeductionDetails.MonthlyDeductionDetails" %>


<%@ Register assembly="Microsoft.ReportViewer.WebForms" namespace="Microsoft.Reporting.WebForms" tagprefix="rsweb" %>

<!DOCTYPE html>

<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">
    <title>Snowtex ERP</title>
    <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.3.1/jquery.min.js"></script>

    <%--<style>
        #ReportViewer1_ctl09_ctl00_Next_ctl00_ctl00 ReportViewer1_ctl09_ctl00_First_ctl00{
            color:whitesmoke !important
        }
    </style>--%>

    <style>
        .report-link:hover {
    color: red; /* Change to any color you prefer */
    cursor: pointer;
}

    </style>
</head>
<body style="margin: 0px; padding: 0px;overflow: hidden;width: 100%;">
    <form id="form2" runat="server">
        <div>
        </div>
         <asp:ScriptManager ID="ScriptManager1" runat="server" AsyncPostBackTimeout ="360000"></asp:ScriptManager>
        <center>
        <rsweb:ReportViewer ID="ReportViewer1" runat="server" BackColor="#99CCFF" BorderColor="Black" ClientIDMode="AutoID" Height="850px" HighlightBackgroundColor="" InternalBorderColor="204, 204, 204" InternalBorderStyle="Solid" InternalBorderWidth="1px" LinkActiveColor="" LinkActiveHoverColor="" LinkDisabledColor="" PrimaryButtonBackgroundColor="" PrimaryButtonForegroundColor="" PrimaryButtonHoverBackgroundColor="" PrimaryButtonHoverForegroundColor="" SecondaryButtonBackgroundColor="" SecondaryButtonForegroundColor="" SecondaryButtonHoverBackgroundColor="" SecondaryButtonHoverForegroundColor="" SplitterBackColor="" ToolbarDividerColor="" ToolbarForegroundColor="" ToolbarForegroundDisabledColor="" ToolbarHoverBackgroundColor="" ToolbarHoverForegroundColor="" ToolBarItemBorderColor="" ToolBarItemBorderStyle="Solid" ToolBarItemBorderWidth="1px" ToolBarItemHoverBackColor="" ToolBarItemPressedBorderColor="51, 102, 153" ToolBarItemPressedBorderStyle="Solid" ToolBarItemPressedBorderWidth="1px" ToolBarItemPressedHoverBackColor="153, 187, 226" Width="100%" BorderStyle="Solid">
            <LocalReport ReportPath="FairShopManagement\SalaryDeductionDetails\MonthlyDeductionDetails.rdlc">
            </LocalReport>
            
        </rsweb:ReportViewer>
          </center>
    </form>
    <script>
        $('#ReportViewer1_fixedTable tbody tr').attr("align", "center");
    </script>
</body>
</html>