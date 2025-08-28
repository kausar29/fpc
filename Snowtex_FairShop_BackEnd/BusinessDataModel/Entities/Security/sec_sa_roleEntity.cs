using BusinessDataModel.EntityBase;
using System;
 using System.Collections.Generic;
 using System.Text;

 namespace BusinessDataModel.Entities
 {
	 public class sec_sa_roleEntity: BaseEntity
	 {

		 public int? id  { get; set; }

		 public string rolename  { get; set; }

		 public string remarks  { get; set; }

		 public int? serialno  { get; set; }

		 public int? active  { get; set; }

		 public DateTime? createdon  { get; set; }

		 public DateTime? lastmodifiedon  { get; set; }

		 public int? ssogno  { get; set; }

		 public string comments  { get; set; }
	 }
 }