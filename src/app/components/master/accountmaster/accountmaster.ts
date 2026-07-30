import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Accountservice } from '../../../services/master/accountservice';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RoleService } from '../../../services/role';

@Component({
  selector: 'app-accountmaster',
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './accountmaster.html',
  styleUrl: './accountmaster.scss',
})
export class Accountmaster implements OnInit {
  role = '';
  constructor(private accserv: Accountservice, private cd: ChangeDetectorRef,private roleService: RoleService) {
    this.getAcctype();
    this.role = this.roleService.getRole();
  }


  filterType = new FormControl('');
  selectedType = '';
  ngOnInit(): void {
    this.getaccounts();
    this.getAcctype();

  }

  page = new FormGroup({
    PageNum: new FormControl(1),
    PageSize: new FormControl(5)
  });

  account = new FormGroup({
    aid: new FormControl(''),
    accname: new FormControl(''),
    acctype: new FormControl('')
  })



  allaccounts: any;
  getaccounts() {
    this.cd.detectChanges();
    console.log("Button Clicked");
    const pageNum = this.page.value.PageNum ?? 1;
    const pageSize = this.page.value.PageSize ?? 10;
    this.accserv.getaccounts(pageNum, pageSize).subscribe({
      next: res => {
        console.log(res);
        this.allaccounts = res.data;
        this.cd.detectChanges();
      },
      error: err => {
        console.log(err);
      }
    })
  }

  showAlert = false;
  alertMessage = '';
  alertType = '';
  delaccount(id: number) {
    this.accserv.delaccount(id).subscribe({
      next: res => {

        this.alertType = 'warning';
        this.alertMessage = 'Account deleted successfully.';
        this.showAlert = true;

        this.getaccounts();

        setTimeout(() => {
          this.showAlert = false;
        }, 3000);

      },
      error: err => {

        this.alertType = 'danger';
        this.alertMessage = 'Unable to delete account.';
        this.showAlert = true;

        setTimeout(() => {
          this.showAlert = false;
        }, 3000);

        console.log(err);
      }
    });
  }

  alltypes: any;
  getAcctype() {
    this.accserv.getacctype().subscribe({
      next: res => {
        this.alltypes = res;
        console.log("Account types", this.alltypes)
      },
      error: err => {
        console.log(err)
      }
    })
  }

  SaveAccount() {
    console.log(this.account.value);

    const model = {
      accountName: this.account.value.accname,
      type: this.account.value.acctype
    };

    this.accserv.postaccount(model).subscribe({
      next: res => {

        this.alertType = 'success';
        this.alertMessage = `${res.message}`;
        this.showAlert = true;
        console.log(res)
        this.getaccounts();

        this.account.reset();

        const closeBtn = document.getElementById('closeModalBtn') as HTMLButtonElement;
        closeBtn.click();

        setTimeout(() => {
          this.showAlert = false;
        }, 3000);
      }, error: err => {
        console.log(err)
      }
    })
  }


  editaccount(data: any) {
    this.account.patchValue({
      aid: data.accountId,
      accname: data.accountName,
      acctype: data.accountType
    });
  }

  putaccount() {

    const model = {
      accountId: this.account.value.aid,
      accountName: this.account.value.accname,
      type: this.account.value.acctype
    };

    console.log(model);

    this.accserv.putaccount(model).subscribe({
      next: res => {

        this.alertType = 'success';
        this.alertMessage = res.message;
        this.showAlert = true;

        this.getaccounts();

        const closeBtn = document.getElementById('closeModalBtn2') as HTMLButtonElement;
        closeBtn.click();

        this.account.reset();

        setTimeout(() => {
          this.showAlert = false;
        }, 3000);
      },
      error: err => {
        console.log(err);
      }
    });

  }

  next() {
    const pageNum = (this.page.value.PageNum ?? 1) + 1;

    this.page.patchValue({
      PageNum: pageNum
    });

    this.getaccounts();
  }

  prev() {
    let pageNum = (this.page.value.PageNum ?? 1) - 1;

    if (pageNum < 1) {
      pageNum = 1;
    }

    this.page.patchValue({
      PageNum: pageNum
    });

    this.getaccounts();
  }

  filterbytype() {
    console.log("Changed", this.selectedType);

    const type = this.selectedType;
    const page = this.page.value.PageNum ?? 1;
    const size = this.page.value.PageSize ?? 10;
    if (type == "") {
      this.accserv.getaccounts(page, size).subscribe({
        next: res => {
          console.log(res);
          this.allaccounts = res.data;
          this.cd.detectChanges();
        },
        error: err => {
          console.log(err);
        }
      })
    } else {
      this.accserv.filterByType(type, page, size).subscribe({
        next: res => {
          this.cd.detectChanges()
          this.allaccounts = res.data;
          this.alertMessage = `${res.message}`
          this.alertType = "success"
          this.showAlert = true
          setTimeout(() => {
            this.showAlert = false;
          }, 3000);
        },
        error: err => {
          console.log(err)
        }
      })
    }

  }

}
