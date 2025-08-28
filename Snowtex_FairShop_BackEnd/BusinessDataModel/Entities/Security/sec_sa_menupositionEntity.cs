using BusinessDataModel.EntityBase;
using System;
 using System.Collections.Generic;
 using System.Text;

 namespace BusinessDataModel.Entities.Security
{
	 public class sec_sa_menupositionEntity : BaseEntity
	{

		 public int? id  { get; set; }

		 public string menupositionname  { get; set; }

		 public int? active  { get; set; }

		 public DateTime? createdon  { get; set; }

		 public DateTime? lastmodifiedon  { get; set; }

		 public int? ssogno  { get; set; }

		 public string comments  { get; set; }
	 }
 }